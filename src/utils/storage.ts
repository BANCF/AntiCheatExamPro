import {
  ExamConfig,
  SubmissionRecord,
  ExamSessionState,
  ClassRoom,
  TeacherAccount,
  StudentAnswers,
  SubmissionStatus,
  ViolationLog
} from '../types/exam';
import { DEFAULT_EXAM_CONFIG } from '../data/defaultExamConfig';

const STORAGE_KEYS = {
  EXAM_CONFIG: 'anticheat_exam_config_v1',
  SUBMISSIONS: 'anticheat_exam_submissions_v1',
  ACTIVE_SESSION: 'anticheat_active_session_v1',
  PENDING_SUBMISSIONS: 'anticheat_pending_submissions_v1',
  CLASSES: 'anticheat_classes_v1',
  TEACHERS: 'anticheat_teachers_v1'
};

const MAX_SESSION_AGE_MS = 24 * 60 * 60 * 1000; // 24 hours

export type StoredExamSession = ExamSessionState & {
  deadline_ms?: number;
};

export interface PendingSubmissionPayload {
  attempt_id: string;
  student_name: string;
  student_class: string;
  assigned_code: string;
  answers: StudentAnswers;
  status: SubmissionStatus;
  violations_log: ViolationLog[];
  question_ids: string[];
  submit_time: string;
  exam_title?: string;
}

export function getStoredExamConfig(): ExamConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.EXAM_CONFIG);
    if (!raw) return DEFAULT_EXAM_CONFIG;
    return JSON.parse(raw);
  } catch {
    return DEFAULT_EXAM_CONFIG;
  }
}

export function saveExamConfig(config: ExamConfig): void {
  try {
    localStorage.setItem(STORAGE_KEYS.EXAM_CONFIG, JSON.stringify(config));
  } catch (err) {
    console.error('Failed to save exam config:', err);
  }
}

export function getStoredSubmissions(): SubmissionRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SUBMISSIONS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSubmissions(submissions: SubmissionRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SUBMISSIONS, JSON.stringify(submissions));
  } catch (err) {
    console.error('Failed to save submissions:', err);
  }
}

export function addSubmission(submission: SubmissionRecord): SubmissionRecord[] {
  const current = getStoredSubmissions();
  const updated = [submission, ...current.filter((s) => s.submission_id !== submission.submission_id)];
  saveSubmissions(updated);
  return updated;
}

export function getStoredActiveSession(): StoredExamSession | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ACTIVE_SESSION);
    if (!raw) return null;
    const session = JSON.parse(raw) as StoredExamSession;
    const startMs = new Date(session.start_time).getTime();
    const referenceMs = Number.isFinite(startMs)
      ? startMs
      : typeof session.deadline_ms === 'number'
        ? session.deadline_ms - (session.duration_seconds || 0) * 1000
        : NaN;

    // Only discard sessions older than 24h; expired-but-recent sessions must be auto-submitted
    if (Number.isFinite(referenceMs) && Date.now() - referenceMs > MAX_SESSION_AGE_MS) {
      clearActiveSession();
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

export function saveActiveSession(session: StoredExamSession): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_SESSION, JSON.stringify(session));
  } catch (err) {
    console.error('Failed to save active session, retrying without inline pdf_url:', err);
    if (session.effective_config?.pdf_url) {
      try {
        const { pdf_url: _drop, ...restConfig } = session.effective_config;
        const strippedSession: StoredExamSession = {
          ...session,
          effective_config: restConfig as ExamConfig
        };
        localStorage.setItem(STORAGE_KEYS.ACTIVE_SESSION, JSON.stringify(strippedSession));
      } catch (retryErr) {
        console.error('Retry save active session without pdf_url also failed:', retryErr);
      }
    }
  }
}

export function clearActiveSession(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.ACTIVE_SESSION);
  } catch (err) {
    console.error('Failed to clear active session:', err);
  }
}

export function getPendingSubmissions(): Record<string, PendingSubmissionPayload> {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PENDING_SUBMISSIONS);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, PendingSubmissionPayload>;
    }
    return {};
  } catch {
    return {};
  }
}

export function getPendingSubmission(attemptId: string): PendingSubmissionPayload | null {
  const all = getPendingSubmissions();
  return all[attemptId] || null;
}

export function savePendingSubmission(payload: PendingSubmissionPayload): void {
  try {
    const all = getPendingSubmissions();
    all[payload.attempt_id] = payload;
    localStorage.setItem(STORAGE_KEYS.PENDING_SUBMISSIONS, JSON.stringify(all));
  } catch (err) {
    console.error('Failed to save pending submission to localStorage:', err);
  }
}

export function removePendingSubmission(attemptId: string): void {
  try {
    const all = getPendingSubmissions();
    if (attemptId in all) {
      delete all[attemptId];
      if (Object.keys(all).length === 0) {
        localStorage.removeItem(STORAGE_KEYS.PENDING_SUBMISSIONS);
      } else {
        localStorage.setItem(STORAGE_KEYS.PENDING_SUBMISSIONS, JSON.stringify(all));
      }
    }
  } catch (err) {
    console.error('Failed to remove pending submission from localStorage:', err);
  }
}

export function getStoredClasses(): ClassRoom[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CLASSES);
    if (raw === null) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveStoredClasses(classes: ClassRoom[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(classes));
  } catch (err) {
    console.error('Failed to save classes to localStorage, retrying without large inline PDFs:', err);
    try {
      const stripped = classes.map((c) => {
        if (c.examConfig?.pdf_url && c.examConfig.pdf_url.length > 50000) {
          const { pdf_url: _drop, ...restCfg } = c.examConfig;
          return { ...c, examConfig: restCfg };
        }
        return c;
      });
      localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(stripped));
    } catch (retryErr) {
      console.error('Retry save classes to localStorage also failed:', retryErr);
    }
  }
}

export function getStoredTeachers(): TeacherAccount[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TEACHERS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveStoredTeachers(teachers: TeacherAccount[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.TEACHERS, JSON.stringify(teachers));
  } catch (err) {
    console.error('Failed to save teachers to localStorage:', err);
  }
}
