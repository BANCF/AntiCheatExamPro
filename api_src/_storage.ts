import { Redis } from '@upstash/redis';
import { Question, ExamConfig, SubmissionRecord, TeacherAccount, ClassRoom } from '../src/types/exam';
import { DEFAULT_QUESTION_BANK, DEFAULT_EXAM_CONFIG } from '../src/data/defaultQuestionBank';
import { DEFAULT_CLASSES, DEFAULT_TEACHERS } from '../src/data/defaultClasses';

let redisInstance: Redis | null = null;
let redisInitialized = false;
let redisEnvPresent = false;
let redisCircuitOpenUntil = 0;
let lastRedisError: string | null = null;
let lastRedisCallSucceeded = false;

const REDIS_CIRCUIT_COOLDOWN_MS = 30_000;

// Fallback in-memory store for local testing or when Redis is unavailable
let memorySubmissions: SubmissionRecord[] = [];
let memoryBank: Question[] = DEFAULT_QUESTION_BANK;
let memoryConfig: ExamConfig = DEFAULT_EXAM_CONFIG;
let memoryClasses: ClassRoom[] = [];
let memoryClassesInitialized = false;
let memoryTeachers: TeacherAccount[] = DEFAULT_TEACHERS;

function getRedisEnv() {
  const url =
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.KV_REST_API_URL ||
    process.env.UPSTASH_REDIS_REST_KV_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.KV_REST_API_TOKEN ||
    process.env.UPSTASH_REDIS_REST_KV_TOKEN;
  return { url, token };
}

function sanitizeRedisError(err: any): string {
  const raw =
    err?.cause?.code && err?.message
      ? `${err.message} (${err.cause.code})`
      : err?.message || String(err || 'Unknown Redis error');
  return raw
    .replace(/https?:\/\/[^\s"'<>]+/gi, '[redacted-url]')
    .replace(/Bearer\s+[^\s"'<>]+/gi, 'Bearer [redacted]')
    .replace(/token=[^\s&"'<>]+/gi, 'token=[redacted]')
    .slice(0, 160);
}

export function getRedis(): Redis | null {
  if (redisInitialized) return redisInstance;

  const { url, token } = getRedisEnv();
  redisEnvPresent = Boolean(url && token);

  if (url && token) {
    try {
      // Fast-fail retry policy: 1 retry after 150ms instead of default 5 retries (~4.5s hang!)
      redisInstance = new Redis({
        url,
        token,
        retry: {
          retries: 1,
          backoff: () => 150
        }
      });
    } catch (err) {
      lastRedisError = sanitizeRedisError(err);
      lastRedisCallSucceeded = false;
      console.error('❌ Failed to initialize Upstash Redis:', lastRedisError);
      redisInstance = null;
    }
  } else {
    lastRedisError = 'Missing UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN';
    lastRedisCallSucceeded = false;
    console.warn('⚠️ No Upstash Redis env detected. Using in-memory fallback.');
    redisInstance = null;
  }

  redisInitialized = true;
  return redisInstance;
}

async function withRedis<T>(
  op: (redis: Redis) => Promise<T>
): Promise<{ ok: true; value: T } | { ok: false }> {
  const redis = getRedis();
  if (!redis) return { ok: false };
  if (Date.now() < redisCircuitOpenUntil) return { ok: false };

  try {
    const value = await op(redis);
    lastRedisCallSucceeded = true;
    lastRedisError = null;
    redisCircuitOpenUntil = 0;
    return { ok: true, value };
  } catch (err) {
    lastRedisCallSucceeded = false;
    lastRedisError = sanitizeRedisError(err);
    redisCircuitOpenUntil = Date.now() + REDIS_CIRCUIT_COOLDOWN_MS;
    console.error('Redis operation failed (circuit opened 30s):', lastRedisError);
    return { ok: false };
  }
}

export function isRedisConfigured(): boolean {
  return getRedis() !== null;
}

export function isStoragePersistent(): boolean {
  return getRedis() !== null && lastRedisCallSucceeded;
}

export async function checkRedisHealth(): Promise<{
  envPresent: boolean;
  connected: boolean;
  error: string | null;
  latencyMs: number;
}> {
  const { url, token } = getRedisEnv();
  const envPresent = Boolean(url && token);
  if (!envPresent || !url || !token) {
    lastRedisCallSucceeded = false;
    lastRedisError = 'Missing UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN';
    return { envPresent: false, connected: false, error: lastRedisError, latencyMs: 0 };
  }

  // Ensure main client is initialized
  getRedis();

  const t0 = Date.now();
  try {
    // Dedicated no-retry ping client with 2s abort so /api/health always responds quickly
    const pingClient = new Redis({ url, token, retry: false });
    const pingPromise = pingClient.ping();
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Redis ping timeout (>2000ms)')), 2000)
    );
    await Promise.race([pingPromise, timeoutPromise]);
    const latencyMs = Date.now() - t0;
    lastRedisCallSucceeded = true;
    lastRedisError = null;
    redisCircuitOpenUntil = 0;
    return { envPresent: true, connected: true, error: null, latencyMs };
  } catch (err) {
    const latencyMs = Date.now() - t0;
    lastRedisCallSucceeded = false;
    lastRedisError = sanitizeRedisError(err);
    redisCircuitOpenUntil = Date.now() + REDIS_CIRCUIT_COOLDOWN_MS;
    return {
      envPresent: redisEnvPresent || envPresent,
      connected: false,
      error: lastRedisError,
      latencyMs
    };
  }
}

export function handleCors(req: any, res: any): boolean {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS, PUT');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Expose-Headers', 'X-Storage-Persistent');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  if ((req.method || '').toUpperCase() === 'OPTIONS') {
    res.statusCode = 200;
    res.end();
    return true;
  }
  return false;
}

export async function parseJsonBody(req: any): Promise<any> {
  if (Buffer.isBuffer(req.body)) {
    try {
      return JSON.parse(req.body.toString('utf-8'));
    } catch {
      return {};
    }
  }
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  if (req.readableEnded) {
    return {};
  }
  return new Promise((resolve) => {
    let raw = '';
    const timer = setTimeout(() => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    }, 1500);

    req.on('data', (chunk: any) => {
      raw += chunk;
    });
    req.on('end', () => {
      clearTimeout(timer);
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    });
    req.on('error', () => {
      clearTimeout(timer);
      resolve({});
    });
  });
}

export function sendJson(res: any, status: number, data: any) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS, PUT');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Expose-Headers', 'X-Storage-Persistent');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.end(JSON.stringify(data));
}

// ---------------- SUBMISSIONS ----------------
export async function getSubmissions(): Promise<SubmissionRecord[]> {
  const res = await withRedis(async (redis) => {
    let list = await redis.get<any>('exam:submissions');
    if (typeof list === 'string') {
      try {
        list = JSON.parse(list);
      } catch {
        list = [];
      }
    }
    return Array.isArray(list) ? list : [];
  });
  if (res.ok) return res.value;
  return memorySubmissions;
}

export async function addSubmission(sub: SubmissionRecord): Promise<void> {
  const res = await withRedis(async (redis) => {
    let list = await redis.get<any>('exam:submissions');
    if (typeof list === 'string') {
      try {
        list = JSON.parse(list);
      } catch {
        list = [];
      }
    }
    const currentList = Array.isArray(list) ? list : [];
    const filtered = currentList.filter((s: any) => s.submission_id !== sub.submission_id);
    const updated = [sub, ...filtered].slice(0, 2000);
    await redis.set('exam:submissions', updated);
    return updated;
  });
  if (res.ok) {
    memorySubmissions = res.value;
    return;
  }
  memorySubmissions = [sub, ...memorySubmissions.filter((s) => s.submission_id !== sub.submission_id)];
}

export async function deleteSubmission(id: string): Promise<boolean> {
  const res = await withRedis(async (redis) => {
    let list = await redis.get<any>('exam:submissions');
    if (typeof list === 'string') {
      try {
        list = JSON.parse(list);
      } catch {
        list = [];
      }
    }
    const currentList = Array.isArray(list) ? list : [];
    const updated = currentList.filter((s: any) => s.submission_id !== id && s.attempt_id !== id);
    await redis.set('exam:submissions', updated);
    return updated;
  });
  if (res.ok) {
    memorySubmissions = res.value;
    return true;
  }
  const prevCount = memorySubmissions.length;
  memorySubmissions = memorySubmissions.filter((s) => s.submission_id !== id && (s as any).attempt_id !== id);
  return memorySubmissions.length !== prevCount;
}

export async function clearSubmissions(): Promise<void> {
  await withRedis(async (redis) => {
    await redis.del('exam:submissions');
  });
  memorySubmissions = [];
}

// ---------------- QUESTION BANK ----------------
export async function getQuestionBank(): Promise<Question[]> {
  const res = await withRedis(async (redis) => {
    let bank = await redis.get<any>('exam:bank');
    if (typeof bank === 'string') {
      try {
        bank = JSON.parse(bank);
      } catch {
        bank = null;
      }
    }
    if (Array.isArray(bank) && bank.length > 0) {
      const existingIds = new Set(bank.map((q: any) => q.id));
      const missing = DEFAULT_QUESTION_BANK.filter((q) => !existingIds.has(q.id));
      if (missing.length > 0) {
        const merged = [...bank, ...missing];
        await redis.set('exam:bank', merged);
        return merged;
      }
      return bank;
    }
    return DEFAULT_QUESTION_BANK;
  });
  if (res.ok) return res.value;
  return memoryBank.length > 0 ? memoryBank : DEFAULT_QUESTION_BANK;
}

export async function saveQuestionBank(bank: Question[]): Promise<void> {
  await withRedis(async (redis) => {
    await redis.set('exam:bank', bank);
  });
  memoryBank = bank;
}

// ---------------- CONFIG ----------------
export async function getExamConfig(): Promise<ExamConfig> {
  const res = await withRedis(async (redis) => {
    let config = await redis.get<any>('exam:config');
    if (typeof config === 'string') {
      try {
        config = JSON.parse(config);
      } catch {
        config = null;
      }
    }
    if (config && config.title) return config as ExamConfig;
    return DEFAULT_EXAM_CONFIG;
  });
  if (res.ok) return res.value;
  return memoryConfig;
}

export async function saveExamConfig(config: ExamConfig): Promise<void> {
  await withRedis(async (redis) => {
    await redis.set('exam:config', config);
  });
  memoryConfig = config;
}

// ---------------- CLASSES ----------------
export async function getClasses(): Promise<ClassRoom[]> {
  const res = await withRedis(async (redis) => {
    let classes = await redis.get<any>('exam:classes');
    if (typeof classes === 'string') {
      try {
        classes = JSON.parse(classes);
      } catch {
        classes = null;
      }
    }
    if (classes === null || classes === undefined) {
      // First-time initialization only: seed default classes once
      await redis.set('exam:classes', DEFAULT_CLASSES);
      return [...DEFAULT_CLASSES];
    }
    if (Array.isArray(classes)) {
      // Authoritative list: NEVER resurrect deleted default classes
      return classes as ClassRoom[];
    }
    return [...DEFAULT_CLASSES];
  });
  if (res.ok) return res.value;

  if (!memoryClassesInitialized) {
    memoryClasses = [...DEFAULT_CLASSES];
    memoryClassesInitialized = true;
  }
  return memoryClasses;
}

export async function saveClass(classItem: ClassRoom): Promise<ClassRoom[]> {
  const current = await getClasses();
  const normalizedCode = classItem.code.trim().toUpperCase();
  const existingIdx = current.findIndex(
    (c) => c.id === classItem.id || c.code.trim().toUpperCase() === normalizedCode
  );
  let updated: ClassRoom[];
  if (existingIdx >= 0) {
    updated = [...current];
    updated[existingIdx] = classItem;
  } else {
    updated = [...current, classItem];
  }

  await withRedis(async (redis) => {
    await redis.set('exam:classes', updated);
  });
  memoryClasses = updated;
  memoryClassesInitialized = true;
  return updated;
}

export async function deleteClass(idOrCode: string, code?: string): Promise<ClassRoom[]> {
  const current = await getClasses();
  const targetId = idOrCode.trim();
  const targetUpper = targetId.toUpperCase();
  const codeUpper = (code || '').trim().toUpperCase();

  const updated = current.filter((c) => {
    const cId = (c.id || '').trim();
    const cCodeUpper = (c.code || '').trim().toUpperCase();
    if (targetId && (cId === targetId || cCodeUpper === targetUpper)) return false;
    if (codeUpper && cCodeUpper === codeUpper) return false;
    return true;
  });

  await withRedis(async (redis) => {
    await redis.set('exam:classes', updated);
  });
  memoryClasses = updated;
  memoryClassesInitialized = true;
  return updated;
}

// ---------------- TEACHERS ----------------
export async function getTeachers(): Promise<TeacherAccount[]> {
  const res = await withRedis(async (redis) => {
    let teachers = await redis.get<any>('exam:teachers');
    if (typeof teachers === 'string') {
      try {
        teachers = JSON.parse(teachers);
      } catch {
        teachers = null;
      }
    }
    if (Array.isArray(teachers) && teachers.length > 0) return teachers as TeacherAccount[];
    return DEFAULT_TEACHERS;
  });
  if (res.ok) return res.value;
  return memoryTeachers;
}

export async function saveTeacher(teacher: TeacherAccount): Promise<void> {
  const current = await getTeachers();
  const existingIdx = current.findIndex(
    (t) => t.id === teacher.id || t.username.toLowerCase() === teacher.username.toLowerCase()
  );
  let updated: TeacherAccount[];
  if (existingIdx >= 0) {
    updated = [...current];
    updated[existingIdx] = teacher;
  } else {
    updated = [...current, teacher];
  }

  await withRedis(async (redis) => {
    await redis.set('exam:teachers', updated);
  });
  memoryTeachers = updated;
}

export async function deleteTeacher(id: string): Promise<void> {
  const current = await getTeachers();
  const updated = current.filter((t) => t.id !== id);
  await withRedis(async (redis) => {
    await redis.set('exam:teachers', updated);
  });
  memoryTeachers = updated;
}

// ---------------- ACTIVE EXAM SESSIONS ----------------
export interface ActiveStudentSession {
  attemptId: string;
  studentName: string;
  studentClass: string;
  assignedCode: string;
  sanitizedQuestions: any[];
  durationSeconds: number;
  startTime: string;
  totalQuestions: number;
}

const memorySessions = new Map<string, ActiveStudentSession>();

function getSessionKey(studentClass: string, studentName: string): string {
  return `exam:session:${studentClass.trim().toUpperCase()}:${studentName.trim().toUpperCase()}`;
}

export async function getActiveStudentSession(
  studentClass: string,
  studentName: string
): Promise<ActiveStudentSession | null> {
  const key = getSessionKey(studentClass, studentName);
  const res = await withRedis(async (redis) => {
    const session = await redis.get<ActiveStudentSession>(key);
    return session && session.attemptId ? session : null;
  });
  if (res.ok && res.value) return res.value;
  return memorySessions.get(key) || null;
}

export async function saveActiveStudentSession(session: ActiveStudentSession): Promise<void> {
  const key = getSessionKey(session.studentClass, session.studentName);
  const ttl = Math.max(300, (session.durationSeconds || 900) + 600);
  await withRedis(async (redis) => {
    await redis.set(key, session, { ex: ttl });
  });
  memorySessions.set(key, session);
}

export async function deleteActiveStudentSession(
  studentClass: string,
  studentName: string
): Promise<void> {
  const key = getSessionKey(studentClass, studentName);
  await withRedis(async (redis) => {
    await redis.del(key);
  });
  memorySessions.delete(key);
}
