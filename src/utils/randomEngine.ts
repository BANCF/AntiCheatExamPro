import {
  Question,
  SanitizedQuestion,
  SanitizedSingleChoiceQuestion,
  SanitizedTrueFalseQuestion,
  ExamConfig,
  ExamVariant,
  StudentAnswers,
  SubmissionRecord,
  ViolationLog,
  SubmissionStatus
} from '../types/exam';
import { getQuestionClassification } from './questionClassification';
import { pickDistinctQuestions } from './questionSimilarity';

/**
 * Seedable Pseudo-Random Number Generator (Mulberry32)
 */
export function createPRNG(seed: number) {
  let s = Math.floor(seed);
  return function () {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Convert string or number into 32-bit integer seed
 */
export function hashSeed(input: string | number): number {
  if (typeof input === 'number') return Math.abs(Math.floor(input)) || 123456789;
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash) || 987654321;
}

/**
 * Fisher-Yates Shuffle using PRNG
 */
export function shuffleArray<T>(array: T[], prng: () => number): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(prng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Generate Student Exam:
 * 1. Samples questions by distribution
 * 2. Shuffles questions order
 * 3. Shuffles options for single choice
 * 4. STRIPS `is_correct` for anti-cheat security!
 */
export function generateStudentExam(
  seedInput: string | number,
  bank: Question[],
  config: ExamConfig,
  customAssignedCode?: string
): {
  sanitizedQuestions: SanitizedQuestion[];
  pickedOriginalQuestions: Question[];
  assignedCode: string;
  seed: number;
} {
  const seed = hashSeed(seedInput);
  const prng = createPRNG(seed);

  // Filter bank by target_grade, target_subject, target_term if specified
  let pool = bank;
  if (config.target_grade && config.target_grade !== 'all') {
    const matched = pool.filter((q) => getQuestionClassification(q).grade === config.target_grade);
    if (matched.length > 0) pool = matched;
  }
  if (config.target_subject && config.target_subject !== 'all') {
    const matched = pool.filter((q) => getQuestionClassification(q).subject === config.target_subject);
    if (matched.length > 0) pool = matched;
  }
  if (config.target_term && config.target_term !== 'all') {
    const matched = pool.filter((q) => getQuestionClassification(q).term === config.target_term);
    if (matched.length > 0) pool = matched;
  }
  if (config.target_tag && config.target_tag !== 'all') {
    const matched = pool.filter((q) => Array.isArray(q.tags) && q.tags.includes(config.target_tag!));
    if (matched.length > 0) pool = matched;
  }

  // Group by type
  const singleChoicePool = pool.filter((q) => q.type === 'single_choice');
  const trueFalsePool = pool.filter((q) => q.type === 'true_false');

  // Shuffle pools, then keep one copy of each question: the same question often exists in several
  // sources (đề cương, đề mẫu...) under different IDs and must not appear twice in one paper.
  const shuffledSingle = pickDistinctQuestions(shuffleArray(singleChoicePool, prng));
  const shuffledTF = pickDistinctQuestions(shuffleArray(trueFalsePool, prng));

  // Determine desired total questions to pick
  let desiredTotal = Number(config.total_questions_to_pick) || 0;
  if (!desiredTotal) {
    if (config.distribution) {
      desiredTotal = (Number(config.distribution.single_choice) || 0) + (Number(config.distribution.true_false) || 0);
    }
  }
  if (!desiredTotal || desiredTotal <= 0) {
    desiredTotal = Math.min(pool.length, 20);
  }

  // Determine requested single choice and true/false counts
  let desiredSC: number;
  let desiredTF: number;

  if (
    config.distribution &&
    typeof config.distribution.single_choice === 'number' &&
    typeof config.distribution.true_false === 'number'
  ) {
    desiredSC = Math.max(0, config.distribution.single_choice);
    desiredTF = Math.max(0, config.distribution.true_false);

    // If sum of distribution doesn't match total_questions_to_pick, adjust proportionally
    const distSum = desiredSC + desiredTF;
    if (config.total_questions_to_pick && distSum !== config.total_questions_to_pick && distSum > 0) {
      const ratioSC = desiredSC / distSum;
      desiredSC = Math.round(config.total_questions_to_pick * ratioSC);
      desiredTF = config.total_questions_to_pick - desiredSC;
    }
  } else {
    // No explicit distribution specified: allocate ~80% single choice, ~20% true/false if TF available
    if (shuffledTF.length > 0) {
      desiredTF = Math.min(shuffledTF.length, Math.max(1, Math.round(desiredTotal * 0.2)));
      desiredSC = desiredTotal - desiredTF;
    } else {
      desiredSC = desiredTotal;
      desiredTF = 0;
    }
  }

  // Pick counts based on pool availability and compensate if one pool is short
  let scCount = Math.min(desiredSC, shuffledSingle.length);
  let tfCount = Math.min(desiredTF, shuffledTF.length);

  let remainingNeeded = desiredTotal - (scCount + tfCount);
  if (remainingNeeded > 0 && scCount < shuffledSingle.length) {
    const addSC = Math.min(remainingNeeded, shuffledSingle.length - scCount);
    scCount += addSC;
    remainingNeeded -= addSC;
  }
  if (remainingNeeded > 0 && tfCount < shuffledTF.length) {
    const addTF = Math.min(remainingNeeded, shuffledTF.length - tfCount);
    tfCount += addTF;
    remainingNeeded -= addTF;
  }

  const pickedSingle = shuffledSingle.slice(0, scCount);
  const pickedTF = shuffledTF.slice(0, tfCount);

  // Combine and shuffle the overall question order
  const combinedOriginal = shuffleArray([...pickedSingle, ...pickedTF], prng);

  // Generate a friendly 3-digit Exam Code (or use custom code e.g. 101, 102...)
  const assignedCode = customAssignedCode || String(100 + (seed % 900));

  // Sanitize and shuffle options
  const sanitizedQuestions: SanitizedQuestion[] = combinedOriginal.map((q) => {
    if (q.type === 'single_choice') {
      // Shuffle options with PRNG
      const shuffledOptions = shuffleArray(q.options, prng);
      // Strip is_correct
      const cleanOptions = shuffledOptions.map(({ id, text }) => ({ id, text }));
      const cleanQuestion: SanitizedSingleChoiceQuestion = {
        id: q.id,
        type: 'single_choice',
        prompt: q.prompt,
        tags: q.tags,
        options: cleanOptions
      };
      return cleanQuestion;
    } else {
      // true_false items (strip is_correct)
      const cleanItems = q.items.map(({ id, text }) => ({ id, text }));
      const cleanQuestion: SanitizedTrueFalseQuestion = {
        id: q.id,
        type: 'true_false',
        prompt: q.prompt,
        tags: q.tags,
        items: cleanItems
      };
      return cleanQuestion;
    }
  });

  return {
    sanitizedQuestions,
    pickedOriginalQuestions: combinedOriginal,
    assignedCode,
    seed
  };
}

/**
 * Generate a pool of minimum 12 official Exam Variants
 * e.g. Codes 101, 102, 103, ..., 112
 */
export function generateAllExamVariants(
  bank: Question[],
  config: ExamConfig
): ExamVariant[] {
  const count = Math.max(12, config.variants_count || 12);
  const baseCode = config.base_code || 101;
  const salt = config.session_salt || 2026;

  const variants: ExamVariant[] = [];
  for (let i = 0; i < count; i++) {
    const code = String(baseCode + i);
    const variantSeed = hashSeed(`${config.exam_id}_code_${code}_salt_${salt}`);
    const exam = generateStudentExam(variantSeed, bank, config, code);
    variants.push({
      assignedCode: code,
      seed: exam.seed,
      sanitizedQuestions: exam.sanitizedQuestions,
      pickedOriginalQuestions: exam.pickedOriginalQuestions
    });
  }
  return variants;
}

/**
 * Score student's submission against original questions or PDF answer key
 * Scale: 0.0 - 10.0
 * Setup được điểm cho từng phần, tự động chia đều cho các câu trong phần đó.
 */
export function calculateExamScore(
  studentAnswers: StudentAnswers,
  originalQuestions: Question[],
  configOrKey?: Partial<ExamConfig> | Record<string, string>
): {
  calculatedScore: number;
  earnedPoints: number;
  totalPossiblePoints: number;
  correctAnswersCount: number;
  totalQuestions: number;
  perQuestionScores: Record<string, number>;
  perQuestionMaxPoints: Record<string, number>;
} {
  const perQuestionScores: Record<string, number> = {};
  const perQuestionMaxPoints: Record<string, number> = {};
  let correctAnswersCount = 0;

  // 1. Phân biệt chính xác chế độ PDF và Ngân hàng (Bank)
  const isRawKeyMap = Boolean(
    configOrKey &&
    !('exam_mode' in configOrKey) &&
    !('title' in configOrKey) &&
    !('distribution' in configOrKey) &&
    Object.keys(configOrKey).length > 0 &&
    typeof Object.values(configOrKey)[0] === 'string'
  );

  const isPdf =
    configOrKey && 'exam_mode' in configOrKey
      ? configOrKey.exam_mode === 'pdf'
      : (
          Boolean(configOrKey && 'pdf_answer_key' in configOrKey && configOrKey.pdf_answer_key && Object.keys(configOrKey.pdf_answer_key).length > 0) ||
          isRawKeyMap
        );

  if (isPdf) {
    let answerKey: Record<string, string> = {};
    let totalQ = 40;
    let totalPoints = 10.0;

    if (configOrKey && !isRawKeyMap) {
      const pdfCfg = configOrKey as Partial<ExamConfig>;
      answerKey = (pdfCfg.pdf_answer_key && typeof pdfCfg.pdf_answer_key === 'object' ? pdfCfg.pdf_answer_key : {}) as Record<string, string>;
      totalQ = Number(pdfCfg.pdf_total_questions) || Object.keys(answerKey).length || originalQuestions.length || 40;
      totalPoints = Number(pdfCfg.pdf_total_points) || 10.0;
    } else if (configOrKey && isRawKeyMap) {
      answerKey = configOrKey as Record<string, string>;
      totalQ = Object.keys(answerKey).length || originalQuestions.length || 40;
      totalPoints = 10.0;
    }

    if (totalQ === 0) totalQ = Math.max(Object.keys(answerKey).length, originalQuestions.length || 40);

    const pointPerQ = totalQ > 0 ? totalPoints / totalQ : 0;
    let earnedPoints = 0;

    for (let i = 1; i <= totalQ; i++) {
      const qKey = String(i);
      const studentAns = studentAnswers[qKey];
      const correctAns = answerKey[qKey];
      perQuestionMaxPoints[qKey] = Math.round(pointPerQ * 1000) / 1000;

      if (
        studentAns &&
        correctAns &&
        String(studentAns).trim().toUpperCase() === String(correctAns).trim().toUpperCase()
      ) {
        earnedPoints += pointPerQ;
        correctAnswersCount += 1;
        perQuestionScores[qKey] = Math.round(pointPerQ * 1000) / 1000;
      } else {
        perQuestionScores[qKey] = 0;
      }
    }

    const calculatedScore = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 10 * 100) / 100 : 0;
    return {
      calculatedScore: Math.min(10, calculatedScore),
      earnedPoints: Math.round(earnedPoints * 100) / 100,
      totalPossiblePoints: Math.round(totalPoints * 100) / 100,
      correctAnswersCount,
      totalQuestions: totalQ,
      perQuestionScores,
      perQuestionMaxPoints
    };
  }

  // --- BANK EXAM MODE: PHÂN BỔ ĐIỂM THEO TỪNG PHẦN ---
  const config = (configOrKey && typeof configOrKey === 'object' && !isRawKeyMap ? configOrKey : {}) as Partial<ExamConfig>;

  // Defensive filtering: ONLY filter if originalQuestions has MORE items than total_questions_to_pick
  // (e.g. full bank was accidentally passed instead of the student's picked exam questions).
  // When originalQuestions.length <= total_questions_to_pick (or total_questions_to_pick is not set),
  // NEVER filter: unanswered questions score 0 and MUST remain in the denominator.
  let questionsToScore = originalQuestions;
  const answeredKeys = Object.keys(studentAnswers);
  const expectedTotalQuestions = Number(config.total_questions_to_pick) || 0;

  if (expectedTotalQuestions > 0 && originalQuestions.length > expectedTotalQuestions) {
    if (answeredKeys.length > 0) {
      const matchedOnly = originalQuestions.filter((q) => q.id in studentAnswers);
      if (matchedOnly.length > 0) {
        if (matchedOnly.length >= expectedTotalQuestions) {
          questionsToScore = matchedOnly.slice(0, expectedTotalQuestions);
        } else {
          const matchedIds = new Set(matchedOnly.map((q) => q.id));
          const remainingPool = originalQuestions.filter((q) => !matchedIds.has(q.id));
          questionsToScore = [...matchedOnly, ...remainingPool.slice(0, expectedTotalQuestions - matchedOnly.length)];
        }
      } else {
        questionsToScore = originalQuestions.slice(0, expectedTotalQuestions);
      }
    } else {
      questionsToScore = originalQuestions.slice(0, expectedTotalQuestions);
    }
  }

  // Group questions by section
  const scQuestions = questionsToScore.filter((q) => q.type === 'single_choice');
  const tfQuestions = questionsToScore.filter((q) => q.type === 'true_false');

  const dist = config.distribution;
  let scTotalPoints: number;
  let tfTotalPoints: number;

  if (scQuestions.length > 0 && tfQuestions.length === 0) {
    // Only Single Choice section exists
    scTotalPoints = typeof dist?.single_choice_points === 'number' && dist.single_choice_points > 0
      ? dist.single_choice_points
      : 10.0;
    tfTotalPoints = 0;
  } else if (scQuestions.length === 0 && tfQuestions.length > 0) {
    // Only True/False section exists
    scTotalPoints = 0;
    tfTotalPoints = typeof dist?.true_false_points === 'number' && dist.true_false_points > 0
      ? dist.true_false_points
      : 10.0;
  } else if (scQuestions.length > 0 && tfQuestions.length > 0) {
    // Both sections exist
    if (typeof dist?.single_choice_points === 'number' && typeof dist?.true_false_points === 'number') {
      scTotalPoints = dist.single_choice_points;
      tfTotalPoints = dist.true_false_points;
    } else if (typeof dist?.single_choice_points === 'number') {
      scTotalPoints = dist.single_choice_points;
      tfTotalPoints = Math.max(0, 10.0 - scTotalPoints);
    } else if (typeof dist?.true_false_points === 'number') {
      tfTotalPoints = dist.true_false_points;
      scTotalPoints = Math.max(0, 10.0 - tfTotalPoints);
    } else {
      // Default standard MOET 2025: e.g. 7.0 for Single Choice, 3.0 for True/False (or proportional)
      scTotalPoints = 7.0;
      tfTotalPoints = 3.0;
    }
  } else {
    scTotalPoints = 10.0;
    tfTotalPoints = 0;
  }

  // Point per question in each section (Tự động chia điểm cho các câu trong phần)
  const scPointPerQuestion = scQuestions.length > 0 ? scTotalPoints / scQuestions.length : 0;
  const tfPointPerQuestion = tfQuestions.length > 0 ? tfTotalPoints / tfQuestions.length : 0;

  let earnedPoints = 0;

  // 1. Grade Single Choice Section
  for (const q of scQuestions) {
    perQuestionMaxPoints[q.id] = Math.round(scPointPerQuestion * 1000) / 1000;
    const selectedOptId = studentAnswers[q.id];
    const correctOpt = q.options.find((opt) => opt.is_correct);

    if (correctOpt && selectedOptId === correctOpt.id) {
      earnedPoints += scPointPerQuestion;
      correctAnswersCount += 1;
      perQuestionScores[q.id] = Math.round(scPointPerQuestion * 1000) / 1000;
    } else {
      perQuestionScores[q.id] = 0;
    }
  }

  // 2. Grade True/False Section (Chuẩn Bộ GD&ĐT 2025: Đúng 1 ý = 10%, 2 ý = 25%, 3 ý = 50%, 4 ý = 100%)
  for (const q of tfQuestions) {
    perQuestionMaxPoints[q.id] = Math.round(tfPointPerQuestion * 1000) / 1000;
    const subItemsCount = q.items.length || 4;
    const userAnsObj = (studentAnswers[q.id] as Record<string, boolean>) || {};

    let correctSubItems = 0;
    for (const item of q.items) {
      if (typeof item.is_correct === 'boolean') {
        const userVal = userAnsObj[item.id];
        if (userVal === item.is_correct) {
          correctSubItems += 1;
        }
      }
    }

    let questionRatio = 0;
    if (subItemsCount === 4) {
      // Standard 4-item grading table
      if (correctSubItems === 1) questionRatio = 0.1;
      else if (correctSubItems === 2) questionRatio = 0.25;
      else if (correctSubItems === 3) questionRatio = 0.5;
      else if (correctSubItems === 4) questionRatio = 1.0;
    } else {
      // Linear fallback if custom number of sub-items
      questionRatio = subItemsCount > 0 ? correctSubItems / subItemsCount : 0;
    }

    const questionScore = tfPointPerQuestion * questionRatio;
    earnedPoints += questionScore;
    perQuestionScores[q.id] = Math.round(questionScore * 1000) / 1000;

    if (correctSubItems === subItemsCount) {
      correctAnswersCount += 1;
    }
  }

  const totalPossiblePoints = Math.round((scTotalPoints + tfTotalPoints) * 100) / 100 || 10.0;
  let calculatedScore = 0;
  if (totalPossiblePoints > 0) {
    calculatedScore = Math.round((earnedPoints / totalPossiblePoints) * 10 * 100) / 100;
  }

  return {
    calculatedScore: Math.min(10, Math.max(0, calculatedScore)),
    earnedPoints: Math.round(earnedPoints * 100) / 100,
    totalPossiblePoints,
    correctAnswersCount,
    totalQuestions: questionsToScore.length,
    perQuestionScores,
    perQuestionMaxPoints
  };
}

/**
 * Create full submission record
 */
export function buildSubmissionRecord(params: {
  submissionId?: string;
  studentName: string;
  studentClass: string;
  assignedCode: string;
  startTime: string;
  submitTime: string;
  status: SubmissionStatus;
  violationCount: number;
  violationsLog: ViolationLog[];
  studentAnswers: StudentAnswers;
  originalQuestions: Question[];
  examId?: string;
  examTitle?: string;
  config?: Partial<ExamConfig>;
}): SubmissionRecord {
  const {
    calculatedScore,
    earnedPoints,
    totalPossiblePoints,
    correctAnswersCount,
    totalQuestions,
    perQuestionScores,
    perQuestionMaxPoints
  } = calculateExamScore(
    params.studentAnswers,
    params.originalQuestions,
    params.config
  );

  return {
    submission_id: params.submissionId || `sub_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
    exam_id: params.examId,
    exam_title: params.examTitle,
    student_name: params.studentName.trim(),
    student_class: params.studentClass.trim(),
    assigned_code: params.assignedCode,
    start_time: params.startTime,
    submit_time: params.submitTime,
    status: params.status,
    violation_count: params.violationCount,
    violations_log: params.violationsLog,
    student_answers: params.studentAnswers,
    calculated_score: calculatedScore,
    total_questions: totalQuestions,
    correct_points_earned: earnedPoints,
    max_possible_points: totalPossiblePoints,
    correct_answers_count: correctAnswersCount,
    per_question_scores: perQuestionScores,
    per_question_max_points: perQuestionMaxPoints
  };
}
