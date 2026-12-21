import {
  Question,
  ExamConfig,
  SubmissionRecord,
  SanitizedQuestion,
  StudentAnswers,
  ViolationLog,
  SubmissionStatus,
  TeacherAccount,
  ClassRoom
} from '../types/exam';

const API_BASE =
  import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL.replace(/\/$/, '')}/api`
    : '/api';

const DEFAULT_TIMEOUT_MS = 15000;
export const TEACHER_TOKEN_KEY = 'anticheat_teacher_token';

export interface ApiMutationResult {
  ok: boolean;
  status?: number;
  error?: string;
  unauthorized?: boolean;
}

export interface SubmitExamApiResult {
  ok: boolean;
  status: number;
  fatal?: boolean;
  error?: string;
  code?: string;
  data?: {
    success: boolean;
    submission_id: string;
    student_name?: string;
    student_class?: string;
    assigned_code?: string;
    submit_time?: string;
    status?: SubmissionStatus;
  };
}

let onUnauthorizedHandler: (() => void) | null = null;

export function setOnUnauthorizedHandler(handler: (() => void) | null): void {
  onUnauthorizedHandler = handler;
}

export function getTeacherToken(): string | null {
  try {
    return sessionStorage.getItem(TEACHER_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setTeacherToken(token: string): void {
  try {
    sessionStorage.setItem(TEACHER_TOKEN_KEY, token);
  } catch {}
}

export function clearTeacherToken(): void {
  try {
    sessionStorage.removeItem(TEACHER_TOKEN_KEY);
  } catch {}
}

function authHeaders(extra: Record<string, string> = {}): Record<string, string> {
  const token = getTeacherToken();
  if (token) {
    return {
      ...extra,
      Authorization: `Bearer ${token}`
    };
  }
  return { ...extra };
}

function handleUnauthorizedResponse(res: Response): boolean {
  if (res.status === 401) {
    clearTeacherToken();
    if (onUnauthorizedHandler) {
      onUnauthorizedHandler();
    }
    return true;
  }
  return false;
}

async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeoutMs: number = DEFAULT_TIMEOUT_MS
): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      cache: 'no-store',
      ...options,
      signal: controller.signal
    });
  } finally {
    clearTimeout(timeoutId);
  }
}

async function parseErrorFromResponse(res: Response, fallback: string): Promise<string> {
  try {
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = await res.json();
      if (data && typeof data.error === 'string' && data.error.trim()) {
        return data.error;
      }
    }
  } catch {}
  return fallback;
}

async function safeJsonFetch<T>(
  url: string,
  options?: RequestInit,
  requireAuth: boolean = false
): Promise<T | null> {
  try {
    const headers = authHeaders((options?.headers as Record<string, string>) || {});
    const res = await fetchWithTimeout(url, { ...options, headers });
    if (requireAuth && handleUnauthorizedResponse(res)) {
      return null;
    }
    if (!res.ok) return null;
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return null;
    }
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchQuestionBank(): Promise<Question[] | null> {
  return safeJsonFetch<Question[]>(`${API_BASE}/bank`, undefined, true);
}

export async function saveQuestionBankApi(bank: Question[]): Promise<ApiMutationResult> {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/bank`, {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(bank)
    });
    if (handleUnauthorizedResponse(res)) {
      return { ok: false, status: 401, unauthorized: true, error: 'Phiên đăng nhập giáo viên đã hết hạn.' };
    }
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      const error = await parseErrorFromResponse(res, `Lưu ngân hàng câu hỏi thất bại (HTTP ${res.status})`);
      return { ok: false, status: res.status, error };
    }
    return { ok: true, status: res.status };
  } catch (err) {
    console.warn('API saveQuestionBankApi failed:', err);
    return { ok: false, error: 'Không thể kết nối máy chủ để lưu ngân hàng câu hỏi.' };
  }
}

export async function fetchExamConfig(): Promise<ExamConfig | null> {
  return safeJsonFetch<ExamConfig>(`${API_BASE}/config`, undefined, false);
}

export async function saveExamConfigApi(config: ExamConfig): Promise<ApiMutationResult> {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/config`, {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(config)
    });
    if (handleUnauthorizedResponse(res)) {
      return { ok: false, status: 401, unauthorized: true, error: 'Phiên đăng nhập giáo viên đã hết hạn.' };
    }
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      const error = await parseErrorFromResponse(res, `Lưu cấu hình đề thi thất bại (HTTP ${res.status})`);
      return { ok: false, status: res.status, error };
    }
    return { ok: true, status: res.status };
  } catch (err) {
    console.warn('API saveExamConfigApi failed:', err);
    return { ok: false, error: 'Không thể kết nối máy chủ để lưu cấu hình đề thi.' };
  }
}

export async function fetchSubmissionsApi(): Promise<SubmissionRecord[] | null> {
  return safeJsonFetch<SubmissionRecord[]>(`${API_BASE}/submissions`, undefined, true);
}

export async function saveSubmissionRecordApi(record: SubmissionRecord): Promise<ApiMutationResult> {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/submissions`, {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(record)
    });
    if (handleUnauthorizedResponse(res)) {
      return { ok: false, status: 401, unauthorized: true, error: 'Phiên đăng nhập giáo viên đã hết hạn.' };
    }
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      const error = await parseErrorFromResponse(res, `Cập nhật bài nộp thất bại (HTTP ${res.status})`);
      return { ok: false, status: res.status, error };
    }
    return { ok: true, status: res.status };
  } catch (err) {
    console.warn('API saveSubmissionRecordApi failed:', err);
    return { ok: false, error: 'Không thể kết nối máy chủ để lưu bài chấm lại.' };
  }
}

export async function clearSubmissionsApi(): Promise<ApiMutationResult> {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/submissions`, {
      method: 'DELETE',
      headers: authHeaders()
    });
    if (handleUnauthorizedResponse(res)) {
      return { ok: false, status: 401, unauthorized: true, error: 'Phiên đăng nhập giáo viên đã hết hạn.' };
    }
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      const error = await parseErrorFromResponse(res, `Xóa bảng điểm thất bại (HTTP ${res.status})`);
      return { ok: false, status: res.status, error };
    }
    return { ok: true, status: res.status };
  } catch (err) {
    console.warn('API clearSubmissionsApi failed:', err);
    return { ok: false, error: 'Không thể kết nối máy chủ để xóa bảng điểm.' };
  }
}

export async function deleteSubmissionApi(id: string): Promise<ApiMutationResult> {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/submissions/${encodeURIComponent(id)}?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: authHeaders()
    });
    if (handleUnauthorizedResponse(res)) {
      return { ok: false, status: 401, unauthorized: true, error: 'Phiên đăng nhập giáo viên đã hết hạn.' };
    }
    if (!res.ok) {
      const error = await parseErrorFromResponse(res, `Xóa bài nộp thất bại (HTTP ${res.status})`);
      return { ok: false, status: res.status, error };
    }
    return { ok: true, status: res.status };
  } catch (err) {
    console.warn('API deleteSubmissionApi failed:', err);
    return { ok: false, error: 'Không thể kết nối máy chủ để xóa bài nộp.' };
  }
}

export async function deduplicateSubmissionsApi(): Promise<{ ok: boolean; removedCount: number; error?: string }> {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/submissions/deduplicate`, {
      method: 'POST',
      headers: authHeaders()
    });
    if (handleUnauthorizedResponse(res)) {
      return { ok: false, removedCount: 0, error: 'Phiên đăng nhập giáo viên đã hết hạn.' };
    }
    if (res.ok) {
      const data = await res.json();
      return { ok: true, removedCount: data?.removedCount || 0 };
    }
    const error = await parseErrorFromResponse(res, `Lọc bài trùng thất bại (HTTP ${res.status})`);
    return { ok: false, removedCount: 0, error };
  } catch (err) {
    console.warn('API deduplicateSubmissionsApi failed:', err);
    return { ok: false, removedCount: 0, error: 'Không thể kết nối máy chủ để lọc bài trùng.' };
  }
}

export async function fetchHealthApi(): Promise<{
  status: string;
  redis_connected?: boolean;
  redis_env_present?: boolean;
  redis_error?: string | null;
  redis_latency_ms?: number;
} | null> {
  return safeJsonFetch(`${API_BASE}/health`, undefined, false);
}

export async function startStudentExamApi(params: {
  studentName: string;
  studentClass: string;
  pin?: string;
  forceNew?: boolean;
}): Promise<{
  attemptId?: string;
  assignedCode?: string;
  seed?: number;
  sanitizedQuestions?: SanitizedQuestion[];
  durationSeconds?: number;
  remainingSeconds?: number;
  startTime?: string;
  isReconnected?: boolean;
  persistent?: boolean;
  classInfo?: { code: string; name: string; subject: string; examTitle?: string };
  error?: string;
  code?: string;
  status?: number;
}> {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/exam/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        student_name: params.studentName,
        student_class: params.studentClass,
        pin: params.pin,
        forceNew: params.forceNew
      })
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return {
        error: 'Máy chủ phòng thi không phản hồi hợp lệ. Vui lòng thử lại sau giây lát.',
        status: res.status
      };
    }
    const data = await res.json();
    const headerPersistent = res.headers.get('x-storage-persistent');
    const persistent =
      typeof data?.persistent === 'boolean'
        ? data.persistent
        : headerPersistent !== null
          ? headerPersistent !== 'false'
          : undefined;

    if (!res.ok) {
      return {
        error:
          data?.error ||
          (res.status === 503
            ? 'Hệ thống lưu trữ đang bận hoặc gặp sự cố. Vui lòng báo giáo viên và thử lại.'
            : 'Không thể bắt đầu bài thi. Vui lòng kiểm tra thông tin và thử lại.'),
        code: data?.code,
        status: res.status,
        persistent
      };
    }
    return { ...data, persistent, status: res.status };
  } catch (err) {
    console.warn('API startStudentExamApi failed:', err);
    return {
      error: 'Không thể kết nối đến máy chủ phòng thi (hết thời gian chờ hoặc mất mạng). Vui lòng kiểm tra kết nối và thử lại.',
      status: 0
    };
  }
}

export async function submitStudentExamApi(params: {
  attemptId: string;
  studentName: string;
  studentClass: string;
  assignedCode: string;
  answers: StudentAnswers;
  status: SubmissionStatus;
  violationsLog: ViolationLog[];
  questionIds: string[];
}): Promise<SubmitExamApiResult> {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/exam/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        attempt_id: params.attemptId,
        student_name: params.studentName,
        student_class: params.studentClass,
        assigned_code: params.assignedCode,
        answers: params.answers,
        status: params.status,
        violations_log: params.violationsLog,
        question_ids: params.questionIds
      })
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return {
        ok: false,
        status: res.status,
        fatal: res.status >= 400 && res.status < 500,
        error: `Máy chủ phản hồi không hợp lệ (HTTP ${res.status}).`
      };
    }
    const data = await res.json();
    if (res.ok && data?.success === true) {
      return {
        ok: true,
        status: res.status,
        data
      };
    }
    const isClientError = res.status >= 400 && res.status < 500;
    return {
      ok: false,
      status: res.status,
      fatal: isClientError,
      code: data?.code,
      error:
        data?.error ||
        (isClientError
          ? `Máy chủ từ chối bài nộp (HTTP ${res.status}). Vui lòng báo giáo viên ngay.`
          : `Máy chủ chưa lưu được bài nộp (HTTP ${res.status}). Đang thử gửi lại...`)
    };
  } catch (err) {
    console.warn('API submitStudentExamApi failed:', err);
    return {
      ok: false,
      status: 0,
      fatal: false,
      error: 'Mất kết nối hoặc quá thời gian phản hồi khi gửi bài. Đang tự động thử gửi lại...'
    };
  }
}

export async function verifyTeacherLoginApi(credentials: {
  username?: string;
  password: string;
}): Promise<{ success: boolean; teacher?: TeacherAccount; token?: string; error?: string }> {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/auth/teacher`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = await res.json();
      if (res.ok && data?.success && data?.teacher && data?.token) {
        setTeacherToken(String(data.token));
        return {
          success: true,
          teacher: data.teacher,
          token: String(data.token)
        };
      }
      if (!res.ok) {
        return {
          success: false,
          error: data?.error || 'Tên đăng nhập hoặc mật khẩu không chính xác!'
        };
      }
      return {
        success: false,
        error: 'Máy chủ xác thực không cấp mã phiên hợp lệ. Vui lòng thử lại.'
      };
    }
    return {
      success: false,
      error: 'Máy chủ xác thực không phản hồi đúng định dạng JSON.'
    };
  } catch (err) {
    console.warn('API verifyTeacherLoginApi failed:', err);
    return {
      success: false,
      error: 'Không thể kết nối đến máy chủ xác thực. Vui lòng kiểm tra kết nối mạng và thử lại.'
    };
  }
}

export async function fetchTeachersApi(): Promise<TeacherAccount[] | null> {
  return safeJsonFetch<TeacherAccount[]>(`${API_BASE}/teachers`, undefined, true);
}

export async function saveTeacherApi(teacher: Partial<TeacherAccount>): Promise<ApiMutationResult> {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/teachers`, {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(teacher)
    });
    if (handleUnauthorizedResponse(res)) {
      return { ok: false, status: 401, unauthorized: true, error: 'Phiên đăng nhập giáo viên đã hết hạn.' };
    }
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      const error = await parseErrorFromResponse(res, `Lưu tài khoản giáo viên thất bại (HTTP ${res.status})`);
      return { ok: false, status: res.status, error };
    }
    return { ok: true, status: res.status };
  } catch (err) {
    console.warn('API saveTeacherApi failed:', err);
    return { ok: false, error: 'Không thể kết nối máy chủ để lưu tài khoản giáo viên.' };
  }
}

export async function deleteTeacherApi(id: string): Promise<ApiMutationResult> {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/teachers/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: authHeaders()
    });
    if (handleUnauthorizedResponse(res)) {
      return { ok: false, status: 401, unauthorized: true, error: 'Phiên đăng nhập giáo viên đã hết hạn.' };
    }
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      const error = await parseErrorFromResponse(res, `Xóa tài khoản giáo viên thất bại (HTTP ${res.status})`);
      return { ok: false, status: res.status, error };
    }
    return { ok: true, status: res.status };
  } catch (err) {
    console.warn('API deleteTeacherApi failed:', err);
    return { ok: false, error: 'Không thể kết nối máy chủ để xóa tài khoản giáo viên.' };
  }
}

// ---------------- Class Rooms APIs ----------------
export async function fetchClassesWithMetaApi(): Promise<{ classes: ClassRoom[]; persistent: boolean } | null> {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/classes`, {
      headers: authHeaders()
    });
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
): Promise<{ ok: boolean; classes?: ClassRoom[]; persistent?: boolean; error?: string; status?: number }> {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/classes`, {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(classItem)
    });
    if (handleUnauthorizedResponse(res)) {
      return { ok: false, status: 401, error: 'Phiên đăng nhập giáo viên đã hết hạn.' };
    }
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      const error = await parseErrorFromResponse(res, `Lưu thông tin lớp học thất bại (HTTP ${res.status})`);
      return { ok: false, status: res.status, error };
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
      persistent,
      status: res.status
    };
  } catch (err) {
    console.warn('API saveClassApi failed:', err);
    return { ok: false, error: 'Không thể kết nối máy chủ để lưu thông tin lớp học.' };
  }
}

export async function deleteClassApi(
  id: string,
  code?: string
): Promise<{ ok: boolean; classes?: ClassRoom[]; persistent?: boolean; error?: string; status?: number }> {
  try {
    const params = new URLSearchParams();
    if (id) params.set('id', id);
    if (code) params.set('code', code);
    const res = await fetchWithTimeout(`${API_BASE}/classes?${params.toString()}`, {
      method: 'DELETE',
      headers: authHeaders()
    });
    if (handleUnauthorizedResponse(res)) {
      return { ok: false, status: 401, error: 'Phiên đăng nhập giáo viên đã hết hạn.' };
    }
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      const error = await parseErrorFromResponse(res, `Xóa lớp học thất bại (HTTP ${res.status})`);
      return { ok: false, status: res.status, error };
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
      persistent,
      status: res.status
    };
  } catch (err) {
    console.warn('API deleteClassApi failed:', err);
    return { ok: false, error: 'Không thể kết nối máy chủ để xóa lớp học.' };
  }
}
