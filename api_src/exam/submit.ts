import type { IncomingMessage, ServerResponse } from 'http';
import {
  addSubmissionIfAbsent,
  getExamAttemptStrict,
  getClassesStrict,
  getQuestionBankStrict,
  getExamConfigStrict,
  deleteActiveStudentSession,
  parseJsonBody,
  sendJson,
  sendApiError,
  handleCors
} from '../_storage';
import type { ExamConfig, Question, StudentAnswers, SubmissionRecord, ViolationLog } from '../../src/types/exam';
import { calculateExamScore } from '../../src/utils/randomEngine';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (handleCors(req, res)) return;

  if ((req.method || 'GET').toUpperCase() !== 'POST') {
    return sendJson(res, 405, { error: 'Method Not Allowed' });
  }

  try {
    const body = await parseJsonBody(req);
    const {
      attempt_id,
      student_name,
      student_class,
      assigned_code,
      answers,
      status,
      violations_log,
      question_ids
    } = body;

    const attemptId = typeof attempt_id === 'string' ? attempt_id.trim() : '';
    if (!attemptId) {
      return sendJson(res, 400, { error: 'Thiếu attempt_id' });
    }

    const submissionId = `sub_${attemptId}`;
    const safeAnswers: StudentAnswers =
      answers && typeof answers === 'object' && !Array.isArray(answers) ? answers : {};
    const safeViolations: ViolationLog[] = Array.isArray(violations_log) ? violations_log : [];
    const bodyQuestionIds: string[] = Array.isArray(question_ids)
      ? question_ids.map((id: unknown) => String(id)).filter(Boolean)
      : [];

    // Strict reads via strictRedis (A2, A3): never trust client score, always grade on server
    const [attempt, bank] = await Promise.all([
      getExamAttemptStrict(attemptId),
      getQuestionBankStrict()
    ]);

    const submitTime = new Date().toISOString();
    let effectiveConfig: ExamConfig;
    let questionIds: string[];
    let examId: string;
    let examTitle: string;
    let startTime: string;
    let targetStudentName: string;
    let targetStudentClass: string;
    let targetAssignedCode: string;

    if (attempt) {
      effectiveConfig = attempt.config;
      questionIds =
        Array.isArray(attempt.questionIds) && attempt.questionIds.length > 0
          ? attempt.questionIds.map(String)
          : bodyQuestionIds;
      examId = attempt.examId;
      examTitle = attempt.examTitle;
      startTime = attempt.startTime || submitTime;
      targetStudentName = (attempt.studentName || student_name || 'Học sinh').trim();
      targetStudentClass = (attempt.studentClass || student_class || 'Lớp').trim();
      targetAssignedCode = attempt.assignedCode || assigned_code || '101';
    } else {
      const [config, classes] = await Promise.all([
        getExamConfigStrict(),
        getClassesStrict()
      ]);

      targetStudentClass = (student_class || '').trim();
      targetStudentName = (student_name || 'Học sinh').trim();
      targetAssignedCode = assigned_code || '101';

      const matchedClass = classes.find(
        (c) => c.code.trim().toUpperCase() === targetStudentClass.toUpperCase()
      );
      const classCfg = matchedClass?.examConfig || {};
      const effectiveTotal = classCfg.total_questions_to_pick ?? config.total_questions_to_pick ?? 10;

      let effectiveDist = classCfg.distribution;
      if (!effectiveDist && effectiveTotal) {
        const tf = Math.max(0, Math.min(6, Math.round(effectiveTotal * 0.2)));
        const sc = effectiveTotal - tf;
        effectiveDist = { single_choice: sc, true_false: tf };
      }

      effectiveConfig = {
        ...config,
        ...classCfg,
        title: matchedClass?.examTitle || config.title,
        duration_minutes: classCfg.duration_minutes || config.duration_minutes,
        total_questions_to_pick: effectiveTotal,
        distribution: effectiveDist || config.distribution
      };

      questionIds = bodyQuestionIds;
      examId = matchedClass?.id || config.exam_id || 'exam_default';
      examTitle = matchedClass?.examTitle || effectiveConfig.title || config.title;
      startTime = submitTime;
    }

    // Grade strictly on server using original questions from bank or PDF answer key (A3)
    let questionsForGrading: Question[] = [];
    if (effectiveConfig.exam_mode !== 'pdf') {
      const bankMap = new Map(bank.map((q) => [q.id, q]));
      const resolvedQuestions = questionIds
        .map((id) => bankMap.get(id))
        .filter((q): q is Question => Boolean(q));
      questionsForGrading = resolvedQuestions.length > 0 ? resolvedQuestions : bank;
    }

    const scoreRes = calculateExamScore(safeAnswers, questionsForGrading, effectiveConfig);

    const finalRecord: SubmissionRecord = {
      submission_id: submissionId,
      attempt_id: attemptId,
      ...(questionIds.length > 0 ? { question_ids: questionIds } : {}),
      exam_id: examId,
      exam_title: examTitle,
      student_name: targetStudentName,
      student_class: targetStudentClass || 'Lớp',
      assigned_code: targetAssignedCode,
      start_time: startTime,
      submit_time: submitTime,
      status: status === 'FORCE_SUBMITTED' ? 'FORCE_SUBMITTED' : 'SUBMITTED',
      violation_count: safeViolations.length,
      violations_log: safeViolations,
      student_answers: safeAnswers,
      calculated_score: scoreRes.calculatedScore,
      total_questions: scoreRes.totalQuestions,
      correct_points_earned: scoreRes.earnedPoints,
      max_possible_points: scoreRes.totalPossiblePoints,
      correct_answers_count: scoreRes.correctAnswersCount,
      per_question_scores: scoreRes.perQuestionScores,
      per_question_max_points: scoreRes.perQuestionMaxPoints
    };

    // Atomic idempotent write via HSETNX on exam:submissions:h (A1, A2) - first submission wins
    const { submission: savedRecord } = await addSubmissionIfAbsent(finalRecord);
    res.setHeader('X-Storage-Persistent', 'true');

    // Best-effort cleanup of active session after durable write succeeded
    if (savedRecord.student_class && savedRecord.student_name) {
      try {
        await deleteActiveStudentSession(savedRecord.student_class, savedRecord.student_name);
      } catch {
        // Non-fatal: submission is already durably stored
      }
    }

    // Return receipt without answers/score for student privacy
    return sendJson(res, 200, {
      success: true,
      submission_id: savedRecord.submission_id,
      student_name: savedRecord.student_name,
      student_class: savedRecord.student_class,
      assigned_code: savedRecord.assigned_code,
      submit_time: savedRecord.submit_time,
      status: savedRecord.status
    });
  } catch (err: unknown) {
    console.error('Error submitting exam on Vercel Function:', err);
    return sendApiError(res, err, 'Lỗi máy chủ khi nộp bài');
  }
}
