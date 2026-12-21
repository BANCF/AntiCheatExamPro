import fs from 'fs';
import path from 'path';
import { Question, ExamConfig, SubmissionRecord, ViolationLog, StudentAnswers, TeacherAccount, ClassRoom } from '../src/types/exam';
import { DEFAULT_QUESTION_BANK, DEFAULT_EXAM_CONFIG } from '../src/data/defaultQuestionBank';
import { DEFAULT_CLASSES, DEFAULT_TEACHERS } from '../src/data/defaultClasses';
import { generateAllExamVariants, calculateExamScore } from '../src/utils/randomEngine';

export { DEFAULT_CLASSES, DEFAULT_TEACHERS };

export interface ActiveStudentState {
  socketId?: string;
  attemptId: string;
  studentName: string;
  studentClass: string;
  assignedCode: string;
  seed: number;
  startTime: string;
  durationSeconds: number;
  remainingSeconds: number;
  currentQuestionIndex: number;
  answeredCount: number;
  totalQuestions: number;
  violationCount: number;
  violationsLog: ViolationLog[];
  status: 'IN_PROGRESS' | 'SUBMITTED' | 'FORCE_SUBMITTED' | 'DISCONNECTED';
  lastPing: number;
  pickedOriginalQuestions: Question[];
  questionIds?: string[];
  effectiveConfig?: ExamConfig;
  examId?: string;
  examTitle?: string;
}

const DATA_DIR = path.resolve(process.cwd(), 'server_data');
const DATA_FILE = path.join(DATA_DIR, 'db.json');

interface StoredData {
  bank: Question[];
  config: ExamConfig;
  submissions: SubmissionRecord[];
  teachers?: TeacherAccount[];
  classes?: ClassRoom[];
}

class ServerStore {
  public bank: Question[] = DEFAULT_QUESTION_BANK;
  public config: ExamConfig = DEFAULT_EXAM_CONFIG;
  public submissions: SubmissionRecord[] = [];
  public teachers: TeacherAccount[] = DEFAULT_TEACHERS;
  public classes: ClassRoom[] = DEFAULT_CLASSES;
  public activeStudents: Map<string, ActiveStudentState> = new Map();

  constructor() {
    this.initStore();
  }

  private initStore() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }

      if (fs.existsSync(DATA_FILE)) {
        const raw = fs.readFileSync(DATA_FILE, 'utf-8');
        const parsed: StoredData = JSON.parse(raw);
        if (parsed.bank && Array.isArray(parsed.bank)) {
          this.bank = parsed.bank;
          const existingIds = new Set(this.bank.map((q) => q.id));
          const missing = DEFAULT_QUESTION_BANK.filter((q) => !existingIds.has(q.id));
          if (missing.length > 0) {
            this.bank = [...this.bank, ...missing];
            this.persist();
          }
        }
        if (parsed.config) this.config = parsed.config;
        if (parsed.submissions && Array.isArray(parsed.submissions)) this.submissions = parsed.submissions;
        if (parsed.teachers && Array.isArray(parsed.teachers) && parsed.teachers.length > 0) {
          this.teachers = parsed.teachers;
        }
        if (parsed.classes && Array.isArray(parsed.classes) && parsed.classes.length > 0) {
          this.classes = parsed.classes;
        }
      } else {
        this.persist();
      }
    } catch (err) {
      console.warn('Failed to load store from disk, using defaults:', err);
    }
  }

  /**
   * Atomic write of db.json (write to temp file in same directory, then rename).
   * Throws on failure so callers can return 503 STORAGE_DOWN.
   */
  public persistOrThrow(): void {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const data: StoredData = {
      bank: this.bank,
      config: this.config,
      submissions: this.submissions,
      teachers: this.teachers,
      classes: this.classes
    };
    const tmpFile = path.join(
      DATA_DIR,
      `db.${process.pid}.${Date.now()}.${Math.random().toString(36).slice(2, 8)}.tmp`
    );
    try {
      fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), 'utf-8');
      fs.renameSync(tmpFile, DATA_FILE);
    } catch (err) {
      try {
        if (fs.existsSync(tmpFile)) {
          fs.unlinkSync(tmpFile);
        }
      } catch {
        // Ignore cleanup failure
      }
      throw err;
    }
  }

  public persist(): boolean {
    try {
      this.persistOrThrow();
      return true;
    } catch (err) {
      console.error('Failed to persist store:', err);
      return false;
    }
  }

  private buildEffectiveConfig(matchedClass?: ClassRoom): ExamConfig {
    const classCfg = matchedClass?.examConfig || {};
    const effectiveTotal = classCfg.total_questions_to_pick ?? this.config.total_questions_to_pick ?? 10;

    let effectiveDist = classCfg.distribution;
    if (!effectiveDist && effectiveTotal) {
      const tf = Math.max(0, Math.min(6, Math.round(effectiveTotal * 0.2)));
      const sc = effectiveTotal - tf;
      effectiveDist = { single_choice: sc, true_false: tf };
    }

    return {
      ...this.config,
      ...classCfg,
      title: matchedClass?.examTitle || this.config.title,
      duration_minutes: classCfg.duration_minutes || this.config.duration_minutes,
      total_questions_to_pick: effectiveTotal,
      distribution: effectiveDist || this.config.distribution
    };
  }

  public getOrCreateStudentExam(
    studentName: string,
    studentClass: string,
    classOverride?: ClassRoom,
    forceNew: boolean = false
  ) {
    const normName = studentName.trim().toLowerCase();
    const normClass = studentClass.trim().toLowerCase();

    if (!forceNew) {
      for (const [_id, student] of this.activeStudents.entries()) {
        if (
          student.studentName.trim().toLowerCase() === normName &&
          student.studentClass.trim().toLowerCase() === normClass &&
          student.status !== 'SUBMITTED' &&
          student.status !== 'FORCE_SUBMITTED'
        ) {
          // If the class has a specific question count and the existing session has a different count, start fresh!
          const expectedQCount = classOverride?.examConfig?.total_questions_to_pick;
          if (expectedQCount && student.totalQuestions !== expectedQCount) {
            this.activeStudents.delete(student.attemptId);
            break;
          }

          const sanitizedQuestions = student.pickedOriginalQuestions.map((q) => {
            if (q.type === 'single_choice') {
              return {
                id: q.id,
                type: 'single_choice' as const,
                prompt: q.prompt,
                tags: q.tags,
                options: q.options.map(({ id, text }) => ({ id, text }))
              };
            } else {
              return {
                id: q.id,
                type: 'true_false' as const,
                prompt: q.prompt,
                tags: q.tags,
                items: q.items.map(({ id, text }) => ({ id, text }))
              };
            }
          });

          const elapsedSec = Math.floor((Date.now() - new Date(student.startTime).getTime()) / 1000);
          const remainingSeconds = Math.max(10, student.durationSeconds - elapsedSec);

          return {
            attemptId: student.attemptId,
            assignedCode: student.assignedCode,
            seed: student.seed,
            sanitizedQuestions,
            durationSeconds: student.durationSeconds,
            remainingSeconds,
            startTime: student.startTime,
            isReconnected: true
          };
        }
      }
    } else {
      // Remove any pending old attempt for this student in this class so we start 100% clean
      for (const [id, student] of this.activeStudents.entries()) {
        if (
          student.studentName.trim().toLowerCase() === normName &&
          student.studentClass.trim().toLowerCase() === normClass
        ) {
          this.activeStudents.delete(id);
        }
      }
    }

    return this.startStudentExam(studentName, studentClass, classOverride);
  }

  public startStudentExam(studentName: string, studentClass: string, classOverride?: ClassRoom) {
    const effectiveConfig = this.buildEffectiveConfig(classOverride);
    const { pdf_url: _omitPdfUrl, ...attemptConfig } = effectiveConfig;
    const examId = classOverride?.id || this.config.exam_id || 'exam_default';
    const examTitle = classOverride?.examTitle || effectiveConfig.title || this.config.title;

    if (effectiveConfig.exam_mode === 'pdf') {
      const totalQ = effectiveConfig.pdf_total_questions || (effectiveConfig.pdf_answer_key ? Object.keys(effectiveConfig.pdf_answer_key).length : 40);
      const assignedCode = String(100 + Math.floor(Math.random() * 15));
      const sanitizedQuestions: Question[] = Array.from({ length: totalQ }, (_, i) => ({
        id: String(i + 1),
        type: 'single_choice' as const,
        prompt: `Câu ${i + 1}`,
        tags: [effectiveConfig.target_subject || 'Đề PDF'],
        options: [
          { id: 'A', text: 'A' },
          { id: 'B', text: 'B' },
          { id: 'C', text: 'C' },
          { id: 'D', text: 'D' }
        ]
      }));

      const attemptId = `att_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const durationSeconds = effectiveConfig.duration_minutes * 60;
      const startTime = new Date().toISOString();
      const questionIds = sanitizedQuestions.map((q) => q.id);

      const studentState: ActiveStudentState = {
        attemptId,
        studentName: studentName.trim(),
        studentClass: studentClass.trim(),
        assignedCode,
        seed: 2026,
        startTime,
        durationSeconds,
        remainingSeconds: durationSeconds,
        currentQuestionIndex: 0,
        answeredCount: 0,
        totalQuestions: sanitizedQuestions.length,
        violationCount: 0,
        violationsLog: [],
        status: 'IN_PROGRESS',
        lastPing: Date.now(),
        pickedOriginalQuestions: sanitizedQuestions,
        questionIds,
        effectiveConfig: attemptConfig as ExamConfig,
        examId,
        examTitle
      };

      this.activeStudents.set(attemptId, studentState);

      return {
        attemptId,
        assignedCode,
        seed: 2026,
        sanitizedQuestions,
        durationSeconds,
        remainingSeconds: durationSeconds,
        startTime,
        isReconnected: false
      };
    }

    const variants = generateAllExamVariants(this.bank, effectiveConfig);
    const pickedVariant = variants[Math.floor(Math.random() * variants.length)];
    const { sanitizedQuestions, pickedOriginalQuestions, assignedCode, seed } = pickedVariant;

    const attemptId = `att_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const durationSeconds = effectiveConfig.duration_minutes * 60;
    const startTime = new Date().toISOString();
    const questionIds = pickedOriginalQuestions.map((q) => q.id);

    const studentState: ActiveStudentState = {
      attemptId,
      studentName: studentName.trim(),
      studentClass: studentClass.trim(),
      assignedCode,
      seed,
      startTime,
      durationSeconds,
      remainingSeconds: durationSeconds,
      currentQuestionIndex: 0,
      answeredCount: 0,
      totalQuestions: sanitizedQuestions.length,
      violationCount: 0,
      violationsLog: [],
      status: 'IN_PROGRESS',
      lastPing: Date.now(),
      pickedOriginalQuestions,
      questionIds,
      effectiveConfig: attemptConfig as ExamConfig,
      examId,
      examTitle
    };

    this.activeStudents.set(attemptId, studentState);

    return {
      attemptId,
      assignedCode,
      seed,
      sanitizedQuestions,
      durationSeconds,
      remainingSeconds: durationSeconds,
      startTime,
      isReconnected: false
    };
  }

  public deleteSubmission(idOrAttempt: string): boolean {
    const prevSubmissions = this.submissions;
    const nextSubmissions = this.submissions.filter(
      (s) => s.submission_id !== idOrAttempt && s.attempt_id !== idOrAttempt
    );
    if (nextSubmissions.length !== prevSubmissions.length) {
      this.submissions = nextSubmissions;
      try {
        this.persistOrThrow();
      } catch (err) {
        this.submissions = prevSubmissions;
        throw err;
      }
      return true;
    }
    return false;
  }

  public deduplicateSubmissions(): number {
    const prevSubmissions = this.submissions;
    const initialCount = prevSubmissions.length;
    const seen = new Set<string>();
    const unique: SubmissionRecord[] = [];

    // Sort by submit_time desc so the latest valid submission is kept
    const sorted = [...prevSubmissions].sort(
      (a, b) => new Date(b.submit_time).getTime() - new Date(a.submit_time).getTime()
    );

    for (const sub of sorted) {
      const key = `${sub.student_name.trim().toLowerCase()}_${sub.student_class.trim().toLowerCase()}_${sub.assigned_code}_${sub.exam_id || 'default'}`;
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(sub);
      }
    }

    this.submissions = unique;
    try {
      this.persistOrThrow();
    } catch (err) {
      this.submissions = prevSubmissions;
      throw err;
    }
    return initialCount - unique.length;
  }

  /**
   * Server-side grading (A3 + A8):
   * - Idempotent by attempt_id (submission_id = 'sub_' + attemptId); first submission wins
   * - NEVER trusts client score
   * - NEVER merges two different students with the same name
   * - Atomic db.json persistence; throws on disk failure so handler returns 503
   */
  public submitStudentExam(params: {
    attemptId: string;
    studentName: string;
    studentClass: string;
    assignedCode: string;
    answers: StudentAnswers;
    status: 'SUBMITTED' | 'FORCE_SUBMITTED';
    violationsLog: ViolationLog[];
    questionIds?: string[];
  }): SubmissionRecord {
    const attemptId = params.attemptId.trim();
    const targetId = `sub_${attemptId}`;

    // Idempotent check: first submission wins
    const alreadySaved = this.submissions.find(
      (s) => s.submission_id === targetId || s.attempt_id === attemptId
    );
    if (alreadySaved) {
      return alreadySaved;
    }

    const existing = this.activeStudents.get(attemptId);
    const submitTime = new Date().toISOString();

    const targetStudentName = (existing?.studentName || params.studentName || 'Học sinh').trim();
    const targetStudentClass = (existing?.studentClass || params.studentClass || 'Lớp').trim();
    const targetAssignedCode = existing?.assignedCode || params.assignedCode || '101';

    const matchedClass = this.classes.find(
      (c) => c.code.trim().toUpperCase() === targetStudentClass.toUpperCase()
    );

    const effectiveConfig: ExamConfig = existing?.effectiveConfig
      ? existing.effectiveConfig
      : this.buildEffectiveConfig(matchedClass);

    const examId = existing?.examId || matchedClass?.id || this.config.exam_id || 'exam_default';
    const examTitle = existing?.examTitle || matchedClass?.examTitle || effectiveConfig.title || this.config.title;
    const startTime = existing?.startTime || submitTime;

    const bodyQuestionIds = Array.isArray(params.questionIds)
      ? params.questionIds.map((id) => String(id)).filter(Boolean)
      : [];
    const questionIds =
      existing?.questionIds && existing.questionIds.length > 0
        ? existing.questionIds
        : existing && existing.pickedOriginalQuestions.length > 0
          ? existing.pickedOriginalQuestions.map((q) => q.id)
          : bodyQuestionIds;

    // Resolve original questions from bank using questionIds (handles server restart via body question_ids)
    let questionsForGrading: Question[] = [];
    if (effectiveConfig.exam_mode !== 'pdf') {
      const bankMap = new Map(this.bank.map((q) => [q.id, q]));
      const resolvedFromBank = questionIds
        .map((id) => bankMap.get(id))
        .filter((q): q is Question => Boolean(q));

      if (resolvedFromBank.length > 0) {
        questionsForGrading = resolvedFromBank;
      } else if (existing && existing.pickedOriginalQuestions.length > 0) {
        questionsForGrading = existing.pickedOriginalQuestions;
      } else {
        questionsForGrading = this.bank;
      }
    }

    const scoreRes = calculateExamScore(params.answers, questionsForGrading, effectiveConfig);

    const submission: SubmissionRecord = {
      submission_id: targetId,
      attempt_id: attemptId,
      ...(questionIds.length > 0 ? { question_ids: questionIds } : {}),
      exam_id: examId,
      exam_title: examTitle,
      student_name: targetStudentName,
      student_class: targetStudentClass,
      assigned_code: targetAssignedCode,
      start_time: startTime,
      submit_time: submitTime,
      status: params.status,
      violation_count: params.violationsLog.length,
      violations_log: params.violationsLog,
      student_answers: params.answers,
      calculated_score: scoreRes.calculatedScore,
      total_questions: scoreRes.totalQuestions,
      correct_points_earned: scoreRes.earnedPoints,
      max_possible_points: scoreRes.totalPossiblePoints,
      correct_answers_count: scoreRes.correctAnswersCount,
      per_question_scores: scoreRes.perQuestionScores,
      per_question_max_points: scoreRes.perQuestionMaxPoints
    };

    const prevSubmissions = this.submissions;
    this.submissions = [submission, ...prevSubmissions];
    try {
      this.persistOrThrow();
    } catch (err) {
      this.submissions = prevSubmissions;
      throw err;
    }

    if (existing) {
      existing.status = params.status;
      existing.answeredCount = Object.keys(params.answers).length;
    }

    return submission;
  }
}

export const serverStore = new ServerStore();
