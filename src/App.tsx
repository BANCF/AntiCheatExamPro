import React, { useState, useEffect, useCallback, useRef, Suspense, lazy } from 'react';
import {
  Question,
  ExamConfig,
  SubmissionRecord,
  SanitizedQuestion,
  StudentAnswers,
  SubmissionStatus,
  ViolationLog,
  TeacherAccount,
  ClassRoom
} from './types/exam';
import {
  getStoredExamConfig,
  saveExamConfig,
  getStoredSubmissions,
  saveSubmissions,
  getStoredActiveSession,
  saveActiveSession,
  clearActiveSession,
  getStoredClasses,
  saveStoredClasses,
  getPendingSubmissions,
  getPendingSubmission,
  savePendingSubmission,
  removePendingSubmission,
  PendingSubmissionPayload,
  StoredExamSession
} from './utils/storage';
import { getStoredQuestionBankAsync, saveQuestionBank } from './utils/bankStorage';
import { ExamLobby } from './components/student/ExamLobby';
import { ExamRunner } from './components/student/ExamRunner';
import { ExamCompleted, SubmissionSyncStatus } from './components/student/ExamCompleted';
import { Shield, GraduationCap, Lock, LogOut, Loader2, AlertTriangle, X } from 'lucide-react';
import {
  fetchQuestionBank,
  saveQuestionBankApi,
  fetchExamConfig,
  saveExamConfigApi,
  fetchSubmissionsApi,
  clearSubmissionsApi,
  deleteSubmissionApi,
  deduplicateSubmissionsApi,
  startStudentExamApi,
  submitStudentExamApi,
  fetchClassesWithMetaApi,
  saveClassApi,
  deleteClassApi,
  getTeacherToken,
  clearTeacherToken,
  setOnUnauthorizedHandler
} from './services/api';
import { getSocket } from './services/socket';

const TeacherConsole = lazy(() =>
  import('./components/teacher/TeacherConsole').then((m) => ({ default: m.TeacherConsole }))
);
const TeacherLoginModal = lazy(() =>
  import('./components/teacher/TeacherLoginModal').then((m) => ({ default: m.TeacherLoginModal }))
);

function getSubmissionsFingerprint(list: SubmissionRecord[]): string {
  return list
    .map((s) => `${s.submission_id}:${s.submit_time}:${s.calculated_score}:${s.violation_count}`)
    .join('|');
}

function hasValidTeacherSession(): boolean {
  try {
    const isLogged = sessionStorage.getItem('anticheat_teacher_logged') === 'true';
    const token = getTeacherToken();
    if (isLogged && !token) {
      sessionStorage.removeItem('anticheat_teacher_logged');
      sessionStorage.removeItem('anticheat_teacher_profile');
      return false;
    }
    return isLogged && Boolean(token);
  } catch {
    return false;
  }
}

const ViewLoadingFallback = () => (
  <div className="flex-1 flex items-center justify-center p-12 text-slate-600 text-sm font-semibold gap-2">
    <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
    <span>Đang tải giao diện...</span>
  </div>
);

interface ActiveStudentSession {
  attemptId: string;
  studentName: string;
  studentClass: string;
  assignedCode: string;
  seed: number;
  sanitizedQuestions: SanitizedQuestion[];
  answers: StudentAnswers;
  durationSeconds: number;
  remainingSeconds: number;
  deadlineMs: number;
  startTime: string;
  violationsLog: ViolationLog[];
  violationCount: number;
  examId?: string;
  examTitle?: string;
  effectiveConfig?: ExamConfig;
}

interface CompletedReceipt {
  attemptId: string;
  studentName: string;
  studentClass: string;
  assignedCode: string;
  status: SubmissionStatus;
  submissionId: string;
  submitTime: string;
}

export function App() {
  // Teacher-only data starts empty on student page (B6)
  const [bank, setBank] = useState<Question[]>([]);
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [config, setConfig] = useState<ExamConfig>(getStoredExamConfig);
  const [classes, setClasses] = useState<ClassRoom[]>(getStoredClasses);
  const [targetClassCode, setTargetClassCode] = useState<string>('');

  const [isTeacherAuthenticated, setIsTeacherAuthenticated] = useState<boolean>(hasValidTeacherSession);

  // Active View Mode: persists across page refresh only when teacher token is valid
  const [appMode, setAppMode] = useState<'teacher' | 'student'>(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('class')) return 'student';
    const isTeacher = hasValidTeacherSession();
    const savedMode = sessionStorage.getItem('anticheat_app_mode');
    if (isTeacher && (params.get('mode') === 'teacher' || savedMode === 'teacher')) {
      return 'teacher';
    }
    return 'student';
  });

  const [currentTeacher, setCurrentTeacher] = useState<TeacherAccount | null>(() => {
    if (!hasValidTeacherSession()) return null;
    try {
      const saved = sessionStorage.getItem('anticheat_teacher_profile');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [isTeacherLoginOpen, setIsTeacherLoginOpen] = useState<boolean>(false);
  const [teacherNotice, setTeacherNotice] = useState<string | null>(null);

  // Student Flow States: 'lobby' | 'running' | 'completed'
  const [studentFlow, setStudentFlow] = useState<'lobby' | 'running' | 'completed'>('lobby');

  // Active Student Exam Session State (never holds answer keys or original bank questions)
  const [currentSession, setCurrentSession] = useState<ActiveStudentSession | null>(null);

  // Completed receipt & real server sync status (B1, B2)
  const [completedReceipt, setCompletedReceipt] = useState<CompletedReceipt | null>(null);
  const [syncStatus, setSyncStatus] = useState<SubmissionSyncStatus>('syncing');
  const [syncError, setSyncError] = useState<string | null>(null);
  const [syncRetryAttempt, setSyncRetryAttempt] = useState<number>(0);

  const isPollingSubmissionsRef = useRef(false);
  const isSubmittingRef = useRef(false);
  const hasRestoredOnMountRef = useRef(false);
  const inFlightAttemptsRef = useRef<Set<string>>(new Set());
  const retryTimersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());
  const activeReceiptAttemptIdRef = useRef<string | null>(null);
  const lastPendingPayloadRef = useRef<PendingSubmissionPayload | null>(null);
  const unauthorizedNotifiedRef = useRef(false);

  const clearRetryTimer = useCallback((attemptId: string) => {
    const existing = retryTimersRef.current.get(attemptId);
    if (existing !== undefined) {
      clearTimeout(existing);
      retryTimersRef.current.delete(attemptId);
    }
  }, []);

  const clearAllRetryTimers = useCallback(() => {
    retryTimersRef.current.forEach((timerId) => clearTimeout(timerId));
    retryTimersRef.current.clear();
  }, []);

  // Clean up timers on unmount
  useEffect(() => {
    return () => clearAllRetryTimers();
  }, [clearAllRetryTimers]);

  // Send a pending submission to the server with exponential backoff (1s, 2s, 4s, max 8s + jitter)
  const sendPendingSubmission = useCallback(
    async (payload: PendingSubmissionPayload, attemptIndex: number = 0) => {
      const attemptId = payload.attempt_id;
      if (inFlightAttemptsRef.current.has(attemptId)) return;

      clearRetryTimer(attemptId);
      inFlightAttemptsRef.current.add(attemptId);

      if (activeReceiptAttemptIdRef.current === attemptId) {
        setSyncStatus('syncing');
        setSyncRetryAttempt(attemptIndex);
      }

      const res = await submitStudentExamApi({
        attemptId,
        studentName: payload.student_name,
        studentClass: payload.student_class,
        assignedCode: payload.assigned_code,
        answers: payload.answers,
        status: payload.status,
        violationsLog: payload.violations_log,
        questionIds: payload.question_ids
      });

      inFlightAttemptsRef.current.delete(attemptId);

      if (res.ok && res.data?.success) {
        removePendingSubmission(attemptId);
        if (activeReceiptAttemptIdRef.current === attemptId) {
          const finalSubmissionId = res.data.submission_id || `sub_${attemptId}`;
          setCompletedReceipt((prev) =>
            prev && prev.attemptId === attemptId
              ? { ...prev, submissionId: finalSubmissionId }
              : prev
          );
          setSyncStatus('synced');
          setSyncError(null);
        }
        return;
      }

      if (res.fatal) {
        // HTTP 4xx client error: do NOT auto-retry, mark failed & instruct student to call teacher
        if (activeReceiptAttemptIdRef.current === attemptId) {
          setSyncStatus('failed');
          setSyncError(res.error || 'Máy chủ từ chối bài nộp (lỗi 4xx). Vui lòng gọi giáo viên ngay!');
        }
        return;
      }

      // Transient error (5xx / 503 / network / timeout): keep in pending queue and retry with backoff + jitter
      if (activeReceiptAttemptIdRef.current === attemptId) {
        setSyncStatus('syncing');
        setSyncError(res.error || 'Chưa kết nối được máy chủ. Đang tự động gửi lại...');
        setSyncRetryAttempt(attemptIndex + 1);
      }

      const baseDelay = Math.min(8000, 1000 * Math.pow(2, attemptIndex));
      const delayMs = Math.max(500, Math.round(baseDelay * (0.85 + Math.random() * 0.15)));
      const timerId = setTimeout(() => {
        retryTimersRef.current.delete(attemptId);
        const latestPayload = getPendingSubmission(attemptId) || payload;
        void sendPendingSubmission(latestPayload, attemptIndex + 1);
      }, delayMs);
      retryTimersRef.current.set(attemptId, timerId);
    },
    [clearRetryTimer]
  );

  // Immediately flush all pending submissions when browser comes back online
  useEffect(() => {
    const handleOnline = () => {
      const pendingList = Object.values(getPendingSubmissions());
      pendingList.forEach((payload) => {
        clearRetryTimer(payload.attempt_id);
        void sendPendingSubmission(payload, 0);
      });
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [clearRetryTimer, sendPendingSubmission]);

  // Helper to reload config & classes from server (used on mount and after teacher login)
  const reloadPublicAndAuthedLobbyData = useCallback(async () => {
    const [serverConfig, classRes] = await Promise.all([
      fetchExamConfig(),
      fetchClassesWithMetaApi()
    ]);

    if (serverConfig && serverConfig.title) {
      setConfig((prev) => {
        if (JSON.stringify(prev) === JSON.stringify(serverConfig)) return prev;
        saveExamConfig(serverConfig);
        return serverConfig;
      });
    }

    if (classRes && classRes.persistent && Array.isArray(classRes.classes)) {
      setClasses((prev) => {
        if (JSON.stringify(prev) === JSON.stringify(classRes.classes)) return prev;
        saveStoredClasses(classRes.classes);
        return classRes.classes;
      });
    }
  }, []);

  // Register global 401 handler for teacher APIs (B7)
  useEffect(() => {
    setOnUnauthorizedHandler(() => {
      if (unauthorizedNotifiedRef.current) return;
      unauthorizedNotifiedRef.current = true;
      clearTeacherToken();
      try {
        sessionStorage.removeItem('anticheat_teacher_logged');
        sessionStorage.removeItem('anticheat_teacher_profile');
        sessionStorage.removeItem('anticheat_app_mode');
      } catch {}
      setCurrentTeacher(null);
      setIsTeacherAuthenticated(false);
      setBank([]);
      setSubmissions([]);
      setAppMode('student');
      setTeacherNotice('Phiên đăng nhập giáo viên đã hết hạn hoặc không hợp lệ. Vui lòng đăng nhập lại!');
      setIsTeacherLoginOpen(true);
    });
    return () => setOnUnauthorizedHandler(null);
  }, []);

  // Fetch ONLY lightweight lobby data on initial mount (classes + config)
  useEffect(() => {
    void reloadPublicAndAuthedLobbyData();
  }, [reloadPublicAndAuthedLobbyData]);

  // Fetch teacher-only data (full config/classes + question bank + submissions) only when authenticated in teacher mode
  useEffect(() => {
    if (appMode !== 'teacher' || !isTeacherAuthenticated) return;

    let active = true;

    void reloadPublicAndAuthedLobbyData();

    (async () => {
      const serverBank = await fetchQuestionBank();
      if (!active) return;
      if (serverBank && serverBank.length > 0) {
        setBank((prev) => {
          const prevIds = prev.map((q) => q.id).join(',');
          const nextIds = serverBank.map((q) => q.id).join(',');
          if (prev.length === serverBank.length && prevIds === nextIds) return prev;
          saveQuestionBank(serverBank);
          return serverBank;
        });
      } else {
        // Dynamic import of default question bank ONLY for authenticated teacher (B6)
        const fallbackBank = await getStoredQuestionBankAsync();
        if (!active) return;
        setBank((prev) => (prev.length > 0 ? prev : fallbackBank));
      }
    })();

    fetchSubmissionsApi().then((serverSubmissions) => {
      if (!active) return;
      if (serverSubmissions && Array.isArray(serverSubmissions)) {
        const stored = getStoredSubmissions();
        setSubmissions((prev) => {
          const map = new Map<string, SubmissionRecord>();
          stored.forEach((s) => map.set(s.submission_id, s));
          prev.forEach((s) => map.set(s.submission_id, s));
          serverSubmissions.forEach((s) => map.set(s.submission_id, s));
          const merged = Array.from(map.values()).sort(
            (a, b) => new Date(b.submit_time).getTime() - new Date(a.submit_time).getTime()
          );
          if (getSubmissionsFingerprint(prev) === getSubmissionsFingerprint(merged)) {
            return prev;
          }
          saveSubmissions(merged);
          return merged;
        });
      }
    });

    return () => {
      active = false;
    };
  }, [appMode, isTeacherAuthenticated, reloadPublicAndAuthedLobbyData]);

  // Cross-tab synchronization via storage events (student tabs never load submissions)
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'anticheat_classes_v1' && e.newValue) {
        try {
          const updated = JSON.parse(e.newValue);
          if (Array.isArray(updated)) setClasses(updated);
        } catch {}
      }
      if (isTeacherAuthenticated && e.key === 'anticheat_exam_submissions_v1' && e.newValue) {
        try {
          const updated = JSON.parse(e.newValue);
          if (Array.isArray(updated)) setSubmissions(updated);
        } catch {}
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [isTeacherAuthenticated]);

  // Background polling (every 10s, only when tab is visible) for submissions in teacher mode
  useEffect(() => {
    if (appMode !== 'teacher' || !isTeacherAuthenticated) return;
    const pollInterval = setInterval(() => {
      if (document.visibilityState !== 'visible' || isPollingSubmissionsRef.current) return;
      isPollingSubmissionsRef.current = true;
      fetchSubmissionsApi()
        .then((remote) => {
          if (remote && Array.isArray(remote)) {
            setSubmissions((prev) => {
              const map = new Map<string, SubmissionRecord>();
              prev.forEach((s) => map.set(s.submission_id, s));
              remote.forEach((s) => map.set(s.submission_id, s));
              const merged = Array.from(map.values()).sort(
                (a, b) => new Date(b.submit_time).getTime() - new Date(a.submit_time).getTime()
              );
              if (getSubmissionsFingerprint(prev) === getSubmissionsFingerprint(merged)) {
                return prev;
              }
              saveSubmissions(merged);
              return merged;
            });
          }
        })
        .finally(() => {
          isPollingSubmissionsRef.current = false;
        });
    }, 10000);
    return () => clearInterval(pollInterval);
  }, [appMode, isTeacherAuthenticated]);

  // Real-time listener for submissions from remote students via WebSocket (teacher mode only)
  useEffect(() => {
    if (appMode !== 'teacher' || !isTeacherAuthenticated) return;
    const socket = getSocket();
    const handleRemoteSubmitted = ({ submission }: { submission: SubmissionRecord }) => {
      setSubmissions((prev) => {
        const filtered = prev.filter((s) => s.submission_id !== submission.submission_id);
        const updated = [submission, ...filtered];
        saveSubmissions(updated);
        return updated;
      });
    };

    socket.on('student:submitted', handleRemoteSubmitted);
    return () => {
      socket.off('student:submitted', handleRemoteSubmitted);
    };
  }, [appMode, isTeacherAuthenticated]);

  // Sync teacher mutations to server and notify teacher clearly on failure (B7)
  const handleUpdateBank = async (newBank: Question[]): Promise<boolean> => {
    const res = await saveQuestionBankApi(newBank);
    if (!res.ok) {
      setTeacherNotice(`Lưu ngân hàng câu hỏi thất bại: ${res.error || 'Lỗi máy chủ'}`);
      return false;
    }
    setBank(newBank);
    saveQuestionBank(newBank);
    return true;
  };

  const handleUpdateConfig = async (newConfig: ExamConfig): Promise<boolean> => {
    const res = await saveExamConfigApi(newConfig);
    if (!res.ok) {
      setTeacherNotice(`Lưu cấu hình đề thi thất bại: ${res.error || 'Lỗi máy chủ'}`);
      return false;
    }
    setConfig(newConfig);
    saveExamConfig(newConfig);
    return true;
  };

  const handleClearSubmissions = async () => {
    const res = await clearSubmissionsApi();
    if (!res.ok) {
      setTeacherNotice(`Xóa toàn bộ bài nộp thất bại: ${res.error || 'Lỗi máy chủ'}`);
      return;
    }
    setSubmissions([]);
    saveSubmissions([]);
  };

  const handleDeleteSubmission = async (submissionId: string) => {
    const res = await deleteSubmissionApi(submissionId);
    if (!res.ok) {
      setTeacherNotice(`Xóa bài nộp thất bại: ${res.error || 'Lỗi máy chủ'}`);
      return;
    }
    setSubmissions((prev) => {
      const updated = prev.filter((s) => s.submission_id !== submissionId);
      saveSubmissions(updated);
      return updated;
    });
  };

  const handleDeduplicateSubmissions = async () => {
    const res = await deduplicateSubmissionsApi();
    if (!res.ok) {
      setTeacherNotice(`Lọc bài trùng thất bại: ${res.error || 'Lỗi máy chủ'}`);
      return;
    }
    const seen = new Set<string>();
    const unique: SubmissionRecord[] = [];
    const sorted = [...submissions].sort(
      (a, b) => new Date(b.submit_time).getTime() - new Date(a.submit_time).getTime()
    );
    for (const sub of sorted) {
      const key = `${sub.student_name.trim().toLowerCase()}_${sub.student_class.trim().toLowerCase()}_${sub.assigned_code}_${sub.exam_id || 'def'}`;
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(sub);
      }
    }
    setSubmissions(unique);
    saveSubmissions(unique);
  };

  // Add realistic mock submissions for quick teacher evaluation
  const handleAddSampleSubmissions = () => {
    const mock1: SubmissionRecord = {
      submission_id: `sub_demo_101_${Date.now()}`,
      student_name: 'Trần Thị Mai',
      student_class: '10A1',
      assigned_code: '102',
      start_time: new Date(Date.now() - 25 * 60 * 1000).toISOString(),
      submit_time: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
      status: 'SUBMITTED',
      violation_count: 0,
      violations_log: [],
      student_answers: { q1: 'opt_1_1', q2: 'opt_2_1' },
      calculated_score: 9.5,
      total_questions: 10,
      correct_points_earned: 9.5,
      max_possible_points: 10
    };

    const mock2: SubmissionRecord = {
      submission_id: `sub_demo_102_${Date.now()}`,
      student_name: 'Lê Hoàng Nam',
      student_class: '10A1',
      assigned_code: '105',
      start_time: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      submit_time: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
      status: 'SUBMITTED',
      violation_count: 1,
      violations_log: [
        {
          id: 'v_demo_1',
          timestamp: new Date(Date.now() - 20 * 60 * 1000).toISOString(),
          type: 'TAB_SWITCH',
          duration: 3,
          note: 'Chuyển tab trình duyệt'
        }
      ],
      student_answers: { q1: 'opt_1_1' },
      calculated_score: 7.25,
      total_questions: 10,
      correct_points_earned: 7.25,
      max_possible_points: 10
    };

    const mock3: SubmissionRecord = {
      submission_id: `sub_demo_103_${Date.now()}`,
      student_name: 'Nguyễn Văn Đạt',
      student_class: '10A2',
      assigned_code: '108',
      start_time: new Date(Date.now() - 18 * 60 * 1000).toISOString(),
      submit_time: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
      status: 'FORCE_SUBMITTED',
      violation_count: 3,
      violations_log: [
        {
          id: 'v_demo_2',
          timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
          type: 'TAB_SWITCH',
          duration: 6,
          note: 'Chuyển tab tra cứu đáp án'
        },
        {
          id: 'v_demo_3',
          timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
          type: 'SHORTCUT_ATTEMPT',
          note: 'Cố tình bấm chuột phải contextmenu'
        },
        {
          id: 'v_demo_4',
          timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
          type: 'DEVTOOLS',
          note: 'Bấm phím F12 mở Developer Tools'
        }
      ],
      student_answers: { q1: 'opt_1_2' },
      calculated_score: 4.5,
      total_questions: 10,
      correct_points_earned: 4.5,
      max_possible_points: 10
    };

    const updated = [mock1, mock2, mock3, ...submissions];
    setSubmissions(updated);
    saveSubmissions(updated);
  };

  // Check URL parameters for direct exam link (?mode=exam or ?mode=teacher or ?class=7A1)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const classParam = params.get('class');
    if (classParam) {
      setTargetClassCode(classParam.trim().toUpperCase());
      setAppMode('student');
      sessionStorage.setItem('anticheat_app_mode', 'student');
    } else if (params.get('mode') === 'teacher' || sessionStorage.getItem('anticheat_app_mode') === 'teacher') {
      if (hasValidTeacherSession()) {
        setAppMode('teacher');
      } else {
        setIsTeacherLoginOpen(true);
      }
    }
  }, []);

  const handleSaveClass = async (classItem: ClassRoom): Promise<boolean> => {
    const res = await saveClassApi(classItem);
    if (!res.ok) {
      setTeacherNotice(`Lưu thông tin lớp "${classItem.code}" thất bại: ${res.error || 'Lỗi máy chủ'}`);
      return false;
    }
    if (res.persistent && Array.isArray(res.classes)) {
      setClasses(res.classes);
      saveStoredClasses(res.classes);
    } else {
      setClasses((prev) => {
        const idx = prev.findIndex((c) => c.id === classItem.id || c.code.toUpperCase() === classItem.code.toUpperCase());
        const updated = idx >= 0 ? prev.map((c, i) => (i === idx ? classItem : c)) : [...prev, classItem];
        saveStoredClasses(updated);
        return updated;
      });
    }
    return true;
  };

  const handleDeleteClass = async (classId: string, classCode?: string): Promise<boolean> => {
    const res = await deleteClassApi(classId, classCode);
    if (!res.ok) {
      setTeacherNotice(`Xóa lớp học thất bại: ${res.error || 'Lỗi máy chủ'}`);
      return false;
    }
    if (res.persistent && Array.isArray(res.classes)) {
      setClasses(res.classes);
      saveStoredClasses(res.classes);
    } else {
      const codeUpper = (classCode || '').trim().toUpperCase();
      const idUpper = classId.trim().toUpperCase();
      setClasses((prev) => {
        const updated = prev.filter((c) => {
          const cId = (c.id || '').trim();
          const cCodeUpper = (c.code || '').trim().toUpperCase();
          if (cId === classId || cCodeUpper === idUpper) return false;
          if (codeUpper && cCodeUpper === codeUpper) return false;
          return true;
        });
        saveStoredClasses(updated);
        return updated;
      });
    }
    return true;
  };

  const handleTeacherLoginSuccess = (teacher: TeacherAccount) => {
    unauthorizedNotifiedRef.current = false;
    setTeacherNotice(null);
    setCurrentTeacher(teacher);
    setIsTeacherAuthenticated(true);
    sessionStorage.setItem('anticheat_teacher_logged', 'true');
    sessionStorage.setItem('anticheat_teacher_profile', JSON.stringify(teacher));
    sessionStorage.setItem('anticheat_app_mode', 'teacher');
    setIsTeacherLoginOpen(false);
    setAppMode('teacher');
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('mode', 'teacher');
      window.history.replaceState({}, '', url.toString());
    } catch {}
    // Immediately reload full config & classes with auth token (B7)
    void reloadPublicAndAuthedLobbyData();
  };

  // Join teacher realtime monitoring room whenever in teacher console
  useEffect(() => {
    if (appMode === 'teacher' && isTeacherAuthenticated) {
      const socket = getSocket();
      socket.emit('teacher:join');
    }
  }, [appMode, isTeacherAuthenticated]);

  const handleTeacherLogout = () => {
    clearTeacherToken();
    setCurrentTeacher(null);
    setIsTeacherAuthenticated(false);
    setBank([]);
    setSubmissions([]);
    setTeacherNotice(null);
    sessionStorage.removeItem('anticheat_teacher_logged');
    sessionStorage.removeItem('anticheat_teacher_profile');
    sessionStorage.removeItem('anticheat_app_mode');
    setAppMode('student');
    setStudentFlow('lobby');
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('mode');
      window.history.replaceState({}, '', url.toString());
    } catch {}
  };

  const handleSwitchTeacher = (teacher: TeacherAccount) => {
    setCurrentTeacher(teacher);
    sessionStorage.setItem('anticheat_teacher_profile', JSON.stringify(teacher));
  };

  // Helper to show ExamCompleted for a pending payload and initiate sync
  const transitionToPendingCompleted = useCallback(
    (payload: PendingSubmissionPayload) => {
      activeReceiptAttemptIdRef.current = payload.attempt_id;
      lastPendingPayloadRef.current = payload;
      setCompletedReceipt({
        attemptId: payload.attempt_id,
        studentName: payload.student_name,
        studentClass: payload.student_class,
        assignedCode: payload.assigned_code,
        status: payload.status,
        submissionId: `sub_${payload.attempt_id}`,
        submitTime: payload.submit_time
      });
      setSyncStatus('syncing');
      setSyncError(null);
      setSyncRetryAttempt(0);
      setCurrentSession(null);
      setStudentFlow('completed');
      setAppMode('student');
    },
    []
  );

  // Restore active student session & pending submission queue ONCE on mount (B1, B3, B4)
  useEffect(() => {
    if (hasRestoredOnMountRef.current) return;
    hasRestoredOnMountRef.current = true;

    let restoredRunning = false;
    let restoredExpiredAutoSubmit = false;

    const active = getStoredActiveSession();
    if (active && !active.is_submitted) {
      const storedConfig = getStoredExamConfig();
      let effectiveCfg: ExamConfig = active.effective_config || {
        ...storedConfig,
        title: active.exam_title || storedConfig.title,
        duration_minutes: Math.ceil((active.duration_seconds || storedConfig.duration_minutes * 60) / 60)
      };

      // If pdf_url was stripped due to localStorage quota, restore from matching class (B3)
      if (effectiveCfg.exam_mode === 'pdf' && !effectiveCfg.pdf_url) {
        const storedClasses = getStoredClasses();
        const matched = storedClasses.find(
          (c) => c.code.trim().toUpperCase() === active.student_class.trim().toUpperCase()
        );
        if (matched?.examConfig?.pdf_url) {
          effectiveCfg = { ...effectiveCfg, pdf_url: matched.examConfig.pdf_url };
        }
      }

      const startMs = new Date(active.start_time).getTime();
      const deadlineMs =
        typeof active.deadline_ms === 'number' && Number.isFinite(active.deadline_ms)
          ? active.deadline_ms
          : Number.isFinite(startMs)
            ? startMs + (active.duration_seconds || 0) * 1000
            : Date.now() + (active.remaining_seconds || 0) * 1000;

      const remaining = Math.max(0, Math.ceil((deadlineMs - Date.now()) / 1000));

      if (remaining <= 0) {
        // Reopened after deadline passed: auto-submit saved answers instead of discarding (B4)
        const submitTime = new Date().toISOString();
        const payload: PendingSubmissionPayload = {
          attempt_id: active.attempt_id,
          student_name: active.student_name,
          student_class: active.student_class,
          assigned_code: active.assigned_code,
          answers: active.answers || {},
          status: 'SUBMITTED',
          violations_log: active.violations_log || [],
          question_ids: (active.questions || []).map((q) => q.id),
          submit_time: submitTime,
          exam_title: active.exam_title || effectiveCfg.title
        };
        savePendingSubmission(payload);
        clearActiveSession();
        transitionToPendingCompleted(payload);
        restoredExpiredAutoSubmit = true;
        void sendPendingSubmission(payload, 0);
      } else {
        const restoredLogs = Array.isArray(active.violations_log) ? active.violations_log : [];
        isSubmittingRef.current = false;
        setCurrentSession({
          attemptId: active.attempt_id,
          studentName: active.student_name,
          studentClass: active.student_class,
          assignedCode: active.assigned_code,
          seed: active.seed,
          sanitizedQuestions: active.questions || [],
          answers: active.answers || {},
          durationSeconds: active.duration_seconds,
          remainingSeconds: remaining,
          deadlineMs,
          startTime: active.start_time,
          violationsLog: restoredLogs,
          violationCount: restoredLogs.length,
          examId: active.exam_id,
          examTitle: active.exam_title || effectiveCfg.title,
          effectiveConfig: effectiveCfg
        });
        setStudentFlow('running');
        setAppMode('student');
        restoredRunning = true;
      }
    }

    // Flush any pending submissions left in localStorage from previous reload/offline session (B1)
    const pendingList = Object.values(getPendingSubmissions());
    if (pendingList.length > 0) {
      if (!restoredRunning && !restoredExpiredAutoSubmit && !hasValidTeacherSession()) {
        const latest = [...pendingList].sort(
          (a, b) => new Date(b.submit_time).getTime() - new Date(a.submit_time).getTime()
        )[0];
        if (latest) {
          transitionToPendingCompleted(latest);
        }
      }
      pendingList.forEach((payload) => {
        void sendPendingSubmission(payload, 0);
      });
    }
  }, [sendPendingSubmission, transitionToPendingCompleted]);

  // Hydrate pdf_url from fetched classes if active PDF session had pdf_url stripped due to quota (B3)
  useEffect(() => {
    if (!currentSession) return;
    if (currentSession.effectiveConfig?.exam_mode !== 'pdf' || currentSession.effectiveConfig?.pdf_url) return;
    const matched = classes.find(
      (c) => c.code.trim().toUpperCase() === currentSession.studentClass.trim().toUpperCase()
    );
    if (matched?.examConfig?.pdf_url) {
      const pdfUrl = matched.examConfig.pdf_url;
      setCurrentSession((prev) => {
        if (!prev || !prev.effectiveConfig || prev.effectiveConfig.pdf_url) return prev;
        return {
          ...prev,
          effectiveConfig: {
            ...prev.effectiveConfig,
            pdf_url: pdfUrl
          }
        };
      });
    }
  }, [classes, currentSession]);

  // Start Exam Handler - Server authoritative only, no offline generation (B6)
  const handleStartExam = async (
    studentName: string,
    studentClass: string,
    pin: string,
    matchedClass?: ClassRoom
  ): Promise<string | null> => {
    const classCfg = matchedClass?.examConfig || {};
    const effectiveTotal = classCfg.total_questions_to_pick ?? config.total_questions_to_pick ?? 10;
    let effectiveDist = classCfg.distribution;
    if (!effectiveDist && effectiveTotal) {
      const tf = Math.max(0, Math.min(6, Math.round(effectiveTotal * 0.2)));
      const sc = effectiveTotal - tf;
      effectiveDist = { single_choice: sc, true_false: tf };
    }

    const serverSession = await startStudentExamApi({
      studentName,
      studentClass,
      pin,
      forceNew: true
    });

    if (!serverSession || serverSession.error || !serverSession.attemptId || !Array.isArray(serverSession.sanitizedQuestions)) {
      return (
        serverSession?.error ||
        'Không thể khởi tạo phiên thi từ máy chủ. Vui lòng kiểm tra kết nối mạng và thử lại.'
      );
    }

    const durationSeconds = serverSession.durationSeconds || (classCfg.duration_minutes || config.duration_minutes) * 60;
    const remainingSeconds =
      serverSession.remainingSeconds !== undefined ? serverSession.remainingSeconds : durationSeconds;
    const deadlineMs = Date.now() + remainingSeconds * 1000;
    const startTime = serverSession.startTime || new Date().toISOString();

    const effectiveConfig: ExamConfig = {
      ...config,
      ...classCfg,
      title: serverSession.classInfo?.examTitle || matchedClass?.examTitle || config.title,
      duration_minutes: Math.ceil(durationSeconds / 60),
      total_questions_to_pick: effectiveTotal,
      distribution: effectiveDist || config.distribution
    };

    const sessionData: ActiveStudentSession = {
      attemptId: serverSession.attemptId,
      studentName,
      studentClass,
      assignedCode: serverSession.assignedCode || '101',
      seed: serverSession.seed || 2026,
      sanitizedQuestions: serverSession.sanitizedQuestions,
      answers: {},
      durationSeconds,
      remainingSeconds,
      deadlineMs,
      startTime,
      violationsLog: [],
      violationCount: 0,
      examId: matchedClass?.id || config.exam_id,
      examTitle: serverSession.classInfo?.examTitle || matchedClass?.examTitle || effectiveConfig.title,
      effectiveConfig
    };

    isSubmittingRef.current = false;
    setCurrentSession(sessionData);

    // Save initial session to localStorage for reload recovery (B3, B4)
    const storableSession: StoredExamSession = {
      attempt_id: sessionData.attemptId,
      assigned_code: sessionData.assignedCode,
      seed: sessionData.seed,
      student_name: sessionData.studentName,
      student_class: sessionData.studentClass,
      questions: sessionData.sanitizedQuestions,
      answers: {},
      start_time: sessionData.startTime,
      duration_seconds: sessionData.durationSeconds,
      remaining_seconds: sessionData.remainingSeconds,
      deadline_ms: sessionData.deadlineMs,
      violation_count: 0,
      violations_log: [],
      is_submitted: false,
      exam_id: sessionData.examId || config.exam_id,
      exam_title: sessionData.examTitle,
      effective_config: effectiveConfig
    };
    saveActiveSession(storableSession);

    // Enter fullscreen if supported
    try {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } catch {
      // Ignore if browser restricts
    }

    setStudentFlow('running');
    return null;
  };

  // Progress auto-save callback (preserves effective_config, exam_title, exam_id, deadline_ms - B3, B4)
  const handleSaveProgress = useCallback(
    (
      answers: StudentAnswers,
      remainingSeconds: number,
      logs: ViolationLog[],
      violationsCount: number,
      deadlineMs: number
    ) => {
      if (!currentSession) return;
      const storableSession: StoredExamSession = {
        attempt_id: currentSession.attemptId,
        assigned_code: currentSession.assignedCode,
        seed: currentSession.seed,
        student_name: currentSession.studentName,
        student_class: currentSession.studentClass,
        questions: currentSession.sanitizedQuestions,
        answers,
        start_time: currentSession.startTime,
        duration_seconds: currentSession.durationSeconds,
        remaining_seconds: remainingSeconds,
        deadline_ms: deadlineMs,
        violation_count: violationsCount,
        violations_log: logs,
        is_submitted: false,
        exam_id: currentSession.examId || config.exam_id,
        exam_title: currentSession.examTitle,
        effective_config: currentSession.effectiveConfig
      };
      saveActiveSession(storableSession);
    },
    [currentSession, config.exam_id]
  );

  // Submit Exam Handler - Ref-locked, queues in localStorage FIRST, then clears session & retries (B1, B2, B6)
  const handleSubmitExam = useCallback(
    (answers: StudentAnswers, status: SubmissionStatus, finalLogs: ViolationLog[]) => {
      if (!currentSession || isSubmittingRef.current) return;
      isSubmittingRef.current = true;

      const submitTime = new Date().toISOString();
      const questionIds = currentSession.sanitizedQuestions.map((q) => q.id);

      const payload: PendingSubmissionPayload = {
        attempt_id: currentSession.attemptId,
        student_name: currentSession.studentName,
        student_class: currentSession.studentClass,
        assigned_code: currentSession.assignedCode,
        answers,
        status,
        violations_log: finalLogs,
        question_ids: questionIds,
        submit_time: submitTime,
        exam_title: currentSession.examTitle
      };

      // 1. Persist pending payload BEFORE sending or clearing active session
      savePendingSubmission(payload);

      // 2. Clear active session & exit fullscreen
      clearActiveSession();
      try {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
      } catch {}

      // 3. Move to ExamCompleted in 'syncing' state
      transitionToPendingCompleted(payload);

      // 4. Send to server with retry loop
      void sendPendingSubmission(payload, 0);
    },
    [currentSession, sendPendingSubmission, transitionToPendingCompleted]
  );

  // Manual retry button handler from ExamCompleted (B2)
  const handleRetrySync = useCallback(() => {
    if (!completedReceipt) return;
    const payload = getPendingSubmission(completedReceipt.attemptId) || lastPendingPayloadRef.current;
    if (!payload) return;
    clearRetryTimer(payload.attempt_id);
    setSyncError(null);
    void sendPendingSubmission(payload, 0);
  }, [completedReceipt, clearRetryTimer, sendPendingSubmission]);

  // Download JSON backup of student's answers (B2)
  const handleDownloadBackup = useCallback(() => {
    if (!completedReceipt) return;
    const payload = getPendingSubmission(completedReceipt.attemptId) || lastPendingPayloadRef.current;
    if (!payload) return;
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeName = payload.student_name.replace(/[^a-zA-Z0-9_-]/g, '_');
    const safeClass = payload.student_class.replace(/[^a-zA-Z0-9_-]/g, '_');
    a.href = url;
    a.download = `bai_lam_${safeClass}_${safeName}_${payload.assigned_code}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [completedReceipt]);

  // Exit from completed view - ONLY allowed when synced, returns to student lobby
  const handleExitCompleted = () => {
    if (syncStatus !== 'synced') return;
    activeReceiptAttemptIdRef.current = null;
    lastPendingPayloadRef.current = null;
    isSubmittingRef.current = false;
    setCompletedReceipt(null);
    setSyncError(null);
    setSyncRetryAttempt(0);
    setStudentFlow('lobby');
    setAppMode('student');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Top Navigation Bar (Hidden during running exam to maintain strict anti-cheat focus) */}
      {studentFlow !== 'running' && (
        <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 shadow-xs">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            {/* Logo & Brand */}
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/30">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-sm sm:text-base text-slate-900 tracking-tight flex items-center gap-1.5">
                  AntiCheat Exam Pro
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-indigo-50 text-indigo-700 border border-indigo-200 font-mono font-medium">
                    v2.1
                  </span>
                </span>
                <span className="text-[11px] text-slate-500 block -mt-0.5">
                  Hệ thống kiểm tra trực tuyến chống gian lận
                </span>
              </div>
            </div>

            {/* Role / Access Control */}
            {appMode === 'teacher' && isTeacherAuthenticated ? (
              <div className="flex items-center gap-2">
                <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Giáo Viên Đã Đăng Nhập
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setAppMode('student');
                    sessionStorage.setItem('anticheat_app_mode', 'student');
                    setStudentFlow('lobby');
                    try {
                      const url = new URL(window.location.href);
                      url.searchParams.delete('mode');
                      window.history.replaceState({}, '', url.toString());
                    } catch {}
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors border border-slate-200"
                >
                  <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Phòng thi Học sinh</span>
                </button>
                <button
                  type="button"
                  onClick={handleTeacherLogout}
                  title="Đăng xuất khỏi bảng điều khiển giáo viên"
                  className="p-1.5 px-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer border border-rose-200 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Đăng xuất</span>
                </button>
              </div>
            ) : (
              /* Student mode: Only show lock button if teacher wants to log in */
              <button
                type="button"
                onClick={() => {
                  if (isTeacherAuthenticated && getTeacherToken()) {
                    setAppMode('teacher');
                    sessionStorage.setItem('anticheat_app_mode', 'teacher');
                    try {
                      const url = new URL(window.location.href);
                      url.searchParams.set('mode', 'teacher');
                      window.history.replaceState({}, '', url.toString());
                    } catch {}
                  } else {
                    setIsTeacherLoginOpen(true);
                  }
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 hover:text-slate-900 text-xs font-medium cursor-pointer transition-colors shadow-xs"
              >
                <Lock className="w-3.5 h-3.5 text-indigo-600" />
                <span>Khu Vực Giáo Viên</span>
              </button>
            )}
          </div>
        </nav>
      )}

      {/* Teacher Error / Session Expiration Banner (B7) */}
      {teacherNotice && studentFlow !== 'running' && (
        <div role="alert" className="max-w-7xl w-full mx-auto px-4 pt-3">
          <div className="p-3.5 rounded-2xl bg-rose-50 border-2 border-rose-400 text-rose-900 text-xs font-semibold flex items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{teacherNotice}</span>
            </div>
            <button
              type="button"
              onClick={() => setTeacherNotice(null)}
              className="p-1 rounded-lg text-rose-500 hover:text-rose-800 hover:bg-rose-100 cursor-pointer"
              aria-label="Đóng thông báo"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content Router */}
      <div className="flex-1 flex flex-col">
        {appMode === 'teacher' && isTeacherAuthenticated ? (
          <Suspense fallback={<ViewLoadingFallback />}>
            <TeacherConsole
              bank={bank}
              config={config}
              submissions={submissions}
              classes={classes}
              currentTeacher={currentTeacher}
              onUpdateBank={handleUpdateBank}
              onUpdateConfig={handleUpdateConfig}
              onSaveClass={handleSaveClass}
              onDeleteClass={handleDeleteClass}
              onClearSubmissions={handleClearSubmissions}
              onDeleteSubmission={handleDeleteSubmission}
              onDeduplicateSubmissions={handleDeduplicateSubmissions}
              onAddSampleSubmissions={handleAddSampleSubmissions}
              onLaunchStudentExam={(classItem) => {
                if (classItem) {
                  setTargetClassCode(classItem.code);
                }
                setAppMode('student');
                sessionStorage.setItem('anticheat_app_mode', 'student');
                setStudentFlow('lobby');
                try {
                  const url = new URL(window.location.href);
                  url.searchParams.delete('mode');
                  if (classItem) url.searchParams.set('class', classItem.code);
                  window.history.replaceState({}, '', url.toString());
                } catch {}
              }}
              onLogoutTeacher={handleTeacherLogout}
              onSwitchTeacher={handleSwitchTeacher}
            />
          </Suspense>
        ) : (
          <>
            {studentFlow === 'lobby' && (
              <ExamLobby
                config={config}
                classes={classes}
                initialClassCode={targetClassCode}
                onStartExam={handleStartExam}
              />
            )}

            {studentFlow === 'running' && currentSession && (
              <ExamRunner
                config={currentSession.effectiveConfig || config}
                attemptId={currentSession.attemptId}
                studentName={currentSession.studentName}
                studentClass={currentSession.studentClass}
                assignedCode={currentSession.assignedCode}
                questions={currentSession.sanitizedQuestions}
                initialAnswers={currentSession.answers}
                initialViolationsLog={currentSession.violationsLog}
                durationSeconds={currentSession.durationSeconds}
                initialRemainingSeconds={currentSession.remainingSeconds}
                deadlineMs={currentSession.deadlineMs}
                startTime={currentSession.startTime}
                onSubmit={handleSubmitExam}
                onSaveProgress={handleSaveProgress}
              />
            )}

            {studentFlow === 'completed' && completedReceipt && (
              <ExamCompleted
                studentName={completedReceipt.studentName}
                studentClass={completedReceipt.studentClass}
                assignedCode={completedReceipt.assignedCode}
                status={completedReceipt.status}
                submissionId={completedReceipt.submissionId}
                submitTime={completedReceipt.submitTime}
                syncStatus={syncStatus}
                syncError={syncError}
                retryAttempt={syncRetryAttempt}
                onRetrySync={handleRetrySync}
                onDownloadBackup={handleDownloadBackup}
                onExit={handleExitCompleted}
              />
            )}
          </>
        )}
      </div>

      {/* Footer (Hidden during exam) */}
      {studentFlow !== 'running' && (
        <footer className="border-t border-slate-800/80 py-4 px-4 text-center text-xs text-slate-500">
          <p>© 2026 AntiCheat Exam Pro • Hệ thống bảo mật & ngẫu nhiên hóa đề thi trực tuyến</p>
        </footer>
      )}

      {/* Teacher Authentication Gatekeeper Modal */}
      {isTeacherLoginOpen && (
        <Suspense fallback={null}>
          <TeacherLoginModal
            onSuccess={handleTeacherLoginSuccess}
            onCancel={() => setIsTeacherLoginOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
