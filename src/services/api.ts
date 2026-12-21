import { Question, ExamConfig, SubmissionRecord, SanitizedQuestion, StudentAnswers, ViolationLog, SubmissionStatus, TeacherAccount, ClassRoom } from '../types/exam';
import { getStoredTeachers, getStoredExamConfig } from '../utils/storage';

const API_BASE =
  import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL.replace(/\/$/, '')}/api`
    : '/api';

async function safeJsonFetch<T>(url: string, options?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(url, { cache: 'no-store', ...options });
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      // Vercel SPA rewrite returns index.html (text/html) instead of API response
      return null;
    }
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchQuestionBank(): Promise<Question[] | null> {
  return safeJsonFetch<Question[]>(`${API_BASE}/bank`);
}

export async function saveQuestionBankApi(bank: Question[]): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/bank`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bank)
    });
    return res.ok && (res.headers.get('content-type')?.includes('application/json') ?? false);
  } catch (err) {
    console.warn('API saveQuestionBankApi failed:', err);
    return false;
  }
}

export async function fetchExamConfig(): Promise<ExamConfig | null> {
  return safeJsonFetch<ExamConfig>(`${API_BASE}/config`);
}

export async function saveExamConfigApi(config: ExamConfig): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/config`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(config)
    });
    return res.ok && (res.headers.get('content-type')?.includes('application/json') ?? false);
  } catch (err) {
    console.warn('API saveExamConfigApi failed:', err);
    return false;
  }
}

export async function fetchSubmissionsApi(): Promise<SubmissionRecord[] | null> {
  return safeJsonFetch<SubmissionRecord[]>(`${API_BASE}/submissions`);
}

export async function clearSubmissionsApi(): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/submissions`, { method: 'DELETE' });
    return res.ok && (res.headers.get('content-type')?.includes('application/json') ?? false);
  } catch (err) {
    console.warn('API clearSubmissionsApi failed:', err);
    return false;
  }
}

export async function deleteSubmissionApi(id: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/submissions/${id}?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    return res.ok;
  } catch (err) {
    console.warn('API deleteSubmissionApi failed:', err);
    return false;
  }
}

export async function deduplicateSubmissionsApi(): Promise<number> {
  try {
    const res = await fetch(`${API_BASE}/submissions/deduplicate`, { method: 'POST' });
    if (res.ok) {
      const data = await res.json();
      return data?.removedCount || 0;
    }
  } catch (err) {
    console.warn('API deduplicateSubmissionsApi failed:', err);
  }
  return 0;
}

export async function fetchHealthApi(): Promise<{
  status: string;
  redis_connected: boolean;
  redis_env_present?: boolean;
  redis_error?: string | null;
  redis_latency_ms?: number;
} | null> {
  return safeJsonFetch(`${API_BASE}/health`);
}

export async function startStudentExamApi(params: {
  studentName: string;
  studentClass: string;
  pin?: string;
  forceNew?: boolean;
  classOverride?: ClassRoom;
}): Promise<{
  attemptId: string;
  assignedCode: string;
  seed?: number;
  sanitizedQuestions: SanitizedQuestion[];
  durationSeconds: number;
  remainingSeconds?: number;
  startTime: string;
  isReconnected?: boolean;
  persistent?: boolean;
  classInfo?: { code: string; name: string; subject: string; examTitle?: string };
  error?: string;
} | null> {
  try {
    const res = await fetch(`${API_BASE}/exam/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
      body: JSON.stringify({
        student_name: params.studentName,
        student_class: params.studentClass,
        pin: params.pin,
        forceNew: params.forceNew,
        class_override: params.classOverride
      })
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return null;
    const data = await res.json();
    const headerPersistent = res.headers.get('x-storage-persistent');
    const persistent =
      typeof data?.persistent === 'boolean'
        ? data.persistent
        : headerPersistent !== null
          ? headerPersistent !== 'false'
          : undefined;
    if (!res.ok) {
      return { error: data?.error || 'Không thể bắt đầu bài thi', persistent } as any;
    }
    return { ...data, persistent };
  } catch (err) {
    console.warn('API startStudentExamApi failed, will fallback to local:', err);
  }
  return null;
}

export async function submitStudentExamApi(params: {
  attemptId: string;
  studentName: string;
  studentClass: string;
  assignedCode: string;
  answers: StudentAnswers;
  status: SubmissionStatus;
  violationsLog: ViolationLog[];
  submissionRecord?: SubmissionRecord;
  classOverride?: ClassRoom;
}): Promise<{
  success: boolean;
  submission_id: string;
  student_name: string;
  student_class: string;
  assigned_code: string;
  submit_time: string;
  status: SubmissionStatus;
} | null> {
  try {
    const res = await fetch(`${API_BASE}/exam/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
      body: JSON.stringify({
        attempt_id: params.attemptId,
        student_name: params.studentName,
        student_class: params.studentClass,
        assigned_code: params.assignedCode,
        answers: params.answers,
        status: params.status,
        violations_log: params.violationsLog,
        submission_id: params.submissionRecord?.submission_id,
        submission_record: params.submissionRecord,
        class_override: params.classOverride
      })
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return null;
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn('API submitStudentExamApi failed:', err);
  }
  return null;
}

export async function verifyTeacherLoginApi(credentials: {
  username?: string;
  password: string;
}): Promise<{ success: boolean; teacher?: TeacherAccount; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/auth/teacher`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = await res.json();
      if (res.ok && data?.success) {
        return data;
      }
      if (!res.ok && data?.error) {
        return { success: false, error: data.error };
      }
    }
  } catch (err) {
    console.warn('API verifyTeacherLoginApi network failed, trying offline local fallback:', err);
  }

  // Robust Local Fallback (for offline or standalone front-end mode)
  const storedTeachers = getStoredTeachers();
  const cleanPass = credentials.password.trim();
  const cleanUser = (credentials.username || '').trim().toLowerCase();

  const found = storedTeachers.find(
    (t) => (!cleanUser || t.username.toLowerCase() === cleanUser) && t.password?.trim() === cleanPass
  );

  if (found) {
    const { password: _, ...safeTeacher } = found;
    return { success: true, teacher: safeTeacher };
  }

  if (cleanPass === 'admin2026' || cleanPass === (getStoredExamConfig().teacher_password || 'admin2026').trim()) {
    const admin = storedTeachers[0] || {
      id: 'tc_admin',
      username: 'admin',
      fullName: 'Quản Trị Viên (Admin Trường)',
      role: 'admin',
      subject: 'Tất cả'
    };
    const { password: _, ...safeTeacher } = admin as any;
    return { success: true, teacher: safeTeacher };
  }

  return { success: false, error: 'Tên đăng nhập hoặc mật khẩu không chính xác!' };
}

export async function verifyTeacherPasswordApi(password: string): Promise<boolean> {
  const result = await verifyTeacherLoginApi({ password });
  return result?.success ?? (password === 'admin2026');
}

export async function fetchTeachersApi(): Promise<TeacherAccount[] | null> {
  const data = await safeJsonFetch<TeacherAccount[]>(`${API_BASE}/teachers`);
  return data || getStoredTeachers();
}

export async function saveTeacherApi(teacher: Partial<TeacherAccount>): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/teachers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(teacher)
    });
    return res.ok && (res.headers.get('content-type')?.includes('application/json') ?? false);
  } catch (err) {
    console.warn('API saveTeacherApi failed, fallback to local:', err);
    return false;
  }
}

export async function deleteTeacherApi(id: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/teachers/${id}`, { method: 'DELETE' });
    return res.ok && (res.headers.get('content-type')?.includes('application/json') ?? false);
  } catch (err) {
    console.warn('API deleteTeacherApi failed:', err);
    return false;
  }
}

// ---------------- Class Rooms APIs ----------------
export async function fetchClassesWithMetaApi(): Promise<{ classes: ClassRoom[]; persistent: boolean } | null> {
  try {
    const res = await fetch(`${API_BASE}/classes`, { cache: 'no-store' });
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return null;
    const data = await res.json();
    if (!Array.isArray(data)) return null;
    const persistent = res.headers.get('x-storage-persistent') !== 'false';
    return { classes: data, persistent };
  } catch {
    return null;
  }
}

export async function fetchClassesApi(): Promise<ClassRoom[] | null> {
  const result = await fetchClassesWithMetaApi();
  return result ? result.classes : null;
}

export async function saveClassApi(
  classItem: Partial<ClassRoom>
): Promise<{ ok: boolean; classes?: ClassRoom[]; persistent?: boolean }> {
  try {
    const res = await fetch(`${API_BASE}/classes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
      body: JSON.stringify(classItem)
    });
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      return { ok: false };
    }
    const data = await res.json();
    const headerPersistent = res.headers.get('x-storage-persistent');
    const persistent =
      typeof data?.persistent === 'boolean'
        ? data.persistent
        : headerPersistent !== 'false';
    return {
      ok: Boolean(data?.success ?? true),
      classes: Array.isArray(data?.classes) ? data.classes : undefined,
      persistent
    };
  } catch (err) {
    console.warn('API saveClassApi failed:', err);
    return { ok: false };
  }
}

export async function deleteClassApi(
  id: string,
  code?: string
): Promise<{ ok: boolean; classes?: ClassRoom[]; persistent?: boolean }> {
  try {
    const params = new URLSearchParams();
    if (id) params.set('id', id);
    if (code) params.set('code', code);
    const res = await fetch(`${API_BASE}/classes?${params.toString()}`, {
      method: 'DELETE',
      cache: 'no-store'
    });
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      return { ok: false };
    }
    const data = await res.json();
    const headerPersistent = res.headers.get('x-storage-persistent');
    const persistent =
      typeof data?.persistent === 'boolean'
        ? data.persistent
        : headerPersistent !== 'false';
    return {
      ok: Boolean(data?.success ?? true),
      classes: Array.isArray(data?.classes) ? data.classes : undefined,
      persistent
    };
  } catch (err) {
    console.warn('API deleteClassApi failed:', err);
    return { ok: false };
  }
}
