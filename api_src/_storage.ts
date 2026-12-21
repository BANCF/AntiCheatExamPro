import { Redis } from '@upstash/redis';
import { Question, ExamConfig, SubmissionRecord, TeacherAccount, ClassRoom } from '../src/types/exam';
import { DEFAULT_QUESTION_BANK, DEFAULT_EXAM_CONFIG } from '../src/data/defaultQuestionBank';
import { DEFAULT_CLASSES, DEFAULT_TEACHERS } from '../src/data/defaultClasses';

const SUBMISSIONS_HASH_KEY = 'exam:submissions:h';
const SUBMISSIONS_LEGACY_KEY = 'exam:submissions';
const ATTEMPT_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days

let redisInstance: Redis | null = null;
let redisInitialized = false;
let redisEnvPresent = false;
let redisCircuitOpenUntil = 0;
let lastRedisError: string | null = null;
let lastRedisCallSucceeded = false;

const REDIS_CIRCUIT_COOLDOWN_MS = 30_000;

// Fallback in-memory store ONLY for non-critical public read fallback when Redis is unavailable
let memoryBank: Question[] = DEFAULT_QUESTION_BANK;
let memoryConfig: ExamConfig = DEFAULT_EXAM_CONFIG;
let memoryClasses: ClassRoom[] = [];
let memoryClassesInitialized = false;
let memoryTeachers: TeacherAccount[] = DEFAULT_TEACHERS;

export class StorageUnavailableError extends Error {
  public readonly code = 'STORAGE_DOWN';

  constructor(message = 'Hệ thống lưu trữ tạm thời không khả dụng. Vui lòng thử lại sau ít giây!') {
    super(message);
    this.name = 'StorageUnavailableError';
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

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
    console.warn('⚠️ No Upstash Redis env detected.');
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

/**
 * Strict Redis executor (A2):
 * - Bypasses circuit breaker
 * - Retries up to 3 attempts (backoff ~200ms, ~500ms)
 * - Throws StorageUnavailableError when Redis is unconfigured or all attempts fail
 */
export async function strictRedis<T>(op: (redis: Redis) => Promise<T>): Promise<T> {
  const redis = getRedis();
  if (!redis) {
    lastRedisCallSucceeded = false;
    throw new StorageUnavailableError('Chưa cấu hình kết nối cơ sở dữ liệu (Redis).');
  }

  const delays = [200, 500];
  let lastErr: unknown = null;

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const value = await op(redis);
      lastRedisCallSucceeded = true;
      lastRedisError = null;
      redisCircuitOpenUntil = 0;
      return value;
    } catch (err) {
      lastErr = err;
      lastRedisCallSucceeded = false;
      lastRedisError = sanitizeRedisError(err);
      console.error(`strictRedis attempt ${attempt + 1}/3 failed:`, lastRedisError);
      if (attempt < delays.length) {
        await sleep(delays[attempt]);
      }
    }
  }

  throw new StorageUnavailableError(
    `Không thể kết nối cơ sở dữ liệu lưu trữ: ${sanitizeRedisError(lastErr)}`
  );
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

export function sendApiError(res: any, err: unknown, fallbackMessage = 'Internal Server Error') {
  if (err instanceof StorageUnavailableError) {
    res.setHeader('X-Storage-Persistent', 'false');
    return sendJson(res, 503, { error: err.message, code: 'STORAGE_DOWN' });
  }
  return sendJson(res, 500, { error: (err as any)?.message || fallbackMessage });
}

function parseJsonValue<T>(raw: unknown): T | null {
  if (raw === null || raw === undefined) return null;
  if (typeof raw === 'string') {
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }
  if (typeof raw === 'object') {
    return raw as T;
  }
  return null;
}

function parseSubmission(raw: unknown): SubmissionRecord | null {
  const parsed = parseJsonValue<SubmissionRecord>(raw);
  if (parsed && typeof parsed.submission_id === 'string' && parsed.submission_id) {
    return parsed;
  }
  return null;
}

function parseLegacySubmissionList(raw: unknown): SubmissionRecord[] {
  let list = raw;
  if (typeof list === 'string') {
    try {
      list = JSON.parse(list);
    } catch {
      list = [];
    }
  }
  if (!Array.isArray(list)) return [];
  const out: SubmissionRecord[] = [];
  for (const item of list) {
    const parsed = parseSubmission(item);
    if (parsed) out.push(parsed);
  }
  return out;
}

// ---------------- SUBMISSIONS (Redis HASH exam:submissions:h + read-only legacy merge) ----------------

export async function getSubmissions(): Promise<SubmissionRecord[]> {
  return strictRedis(async (redis) => {
    const [hashVals, legacyRaw] = await Promise.all([
      redis.hvals<unknown[]>(SUBMISSIONS_HASH_KEY),
      redis.get<unknown>(SUBMISSIONS_LEGACY_KEY)
    ]);

    const byId = new Map<string, SubmissionRecord>();

    // 1. Legacy list first (lower priority)
    for (const sub of parseLegacySubmissionList(legacyRaw)) {
      byId.set(sub.submission_id, sub);
    }

    // 2. Hash values second (higher priority on duplicate submission_id)
    if (Array.isArray(hashVals)) {
      for (const item of hashVals) {
        const sub = parseSubmission(item);
        if (sub) {
          byId.set(sub.submission_id, sub);
        }
      }
    }

    return Array.from(byId.values()).sort(
      (a, b) => new Date(b.submit_time || 0).getTime() - new Date(a.submit_time || 0).getTime()
    );
  });
}

/**
 * Atomic idempotent write for student submission using HSETNX (first write wins).
 * Never reads-modifies-writes the full submission list.
 */
export async function addSubmissionIfAbsent(
  sub: SubmissionRecord
): Promise<{ inserted: boolean; submission: SubmissionRecord }> {
  return strictRedis(async (redis) => {
    const inserted = await redis.hsetnx(SUBMISSIONS_HASH_KEY, sub.submission_id, sub);
    if (inserted === 1) {
      return { inserted: true, submission: sub };
    }
    const existingRaw = await redis.hget<unknown>(SUBMISSIONS_HASH_KEY, sub.submission_id);
    const existing = parseSubmission(existingRaw);
    return { inserted: false, submission: existing || sub };
  });
}

/**
 * Overwrite write for teacher regrade / manual save using HSET.
 */
export async function upsertSubmission(sub: SubmissionRecord): Promise<void> {
  await strictRedis(async (redis) => {
    await redis.hset(SUBMISSIONS_HASH_KEY, { [sub.submission_id]: sub });
  });
}

/**
 * Delete a single submission from BOTH exam:submissions:h and legacy exam:submissions.
 */
export async function deleteSubmission(id: string): Promise<boolean> {
  return strictRedis(async (redis) => {
    const candidateFields = id.startsWith('sub_') ? [id] : [id, `sub_${id}`];
    let hashRemovedCount = Number(await redis.hdel(SUBMISSIONS_HASH_KEY, ...candidateFields)) || 0;

    // Fallback scan if a record had a non-standard submission_id matching attempt_id
    if (hashRemovedCount === 0) {
      const hashVals = await redis.hvals<unknown[]>(SUBMISSIONS_HASH_KEY);
      if (Array.isArray(hashVals)) {
        const matchingIds: string[] = [];
        for (const item of hashVals) {
          const parsed = parseSubmission(item);
          if (parsed && (parsed.submission_id === id || parsed.attempt_id === id)) {
            matchingIds.push(parsed.submission_id);
          }
        }
        if (matchingIds.length > 0) {
          hashRemovedCount = Number(await redis.hdel(SUBMISSIONS_HASH_KEY, ...matchingIds)) || 0;
        }
      }
    }

    // Also remove from legacy list exam:submissions if present
    let legacyRemoved = false;
    const legacyRaw = await redis.get<unknown>(SUBMISSIONS_LEGACY_KEY);
    if (legacyRaw !== null && legacyRaw !== undefined) {
      const legacyList = parseLegacySubmissionList(legacyRaw);
      const filtered = legacyList.filter((s) => s.submission_id !== id && s.attempt_id !== id);
      if (filtered.length !== legacyList.length) {
        legacyRemoved = true;
        if (filtered.length === 0) {
          await redis.del(SUBMISSIONS_LEGACY_KEY);
        } else {
          await redis.set(SUBMISSIONS_LEGACY_KEY, filtered);
        }
      }
    }

    return hashRemovedCount > 0 || legacyRemoved;
  });
}

/**
 * Clear all submissions from BOTH exam:submissions:h and legacy exam:submissions.
 */
export async function clearSubmissions(): Promise<void> {
  await strictRedis(async (redis) => {
    await redis.del(SUBMISSIONS_HASH_KEY, SUBMISSIONS_LEGACY_KEY);
  });
}

/**
 * Deduplicate submissions across both hash and legacy list (keeps newest per student+class+code+exam_id).
 */
export async function deduplicateSubmissions(): Promise<number> {
  return strictRedis(async (redis) => {
    const [hashVals, legacyRaw] = await Promise.all([
      redis.hvals<unknown[]>(SUBMISSIONS_HASH_KEY),
      redis.get<unknown>(SUBMISSIONS_LEGACY_KEY)
    ]);

    const hashIds = new Set<string>();
    const byId = new Map<string, SubmissionRecord>();

    const legacyList = parseLegacySubmissionList(legacyRaw);
    for (const sub of legacyList) {
      byId.set(sub.submission_id, sub);
    }

    if (Array.isArray(hashVals)) {
      for (const item of hashVals) {
        const sub = parseSubmission(item);
        if (sub) {
          hashIds.add(sub.submission_id);
          byId.set(sub.submission_id, sub);
        }
      }
    }

    const sorted = Array.from(byId.values()).sort(
      (a, b) => new Date(b.submit_time || 0).getTime() - new Date(a.submit_time || 0).getTime()
    );

    const seenKeys = new Set<string>();
    const keepIds = new Set<string>();
    const removedIds: string[] = [];

    for (const sub of sorted) {
      const key = `${(sub.student_name || '').trim().toLowerCase()}_${(sub.student_class || '').trim().toLowerCase()}_${sub.assigned_code || ''}_${sub.exam_id || 'default'}`;
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        keepIds.add(sub.submission_id);
      } else {
        removedIds.push(sub.submission_id);
      }
    }

    const hashIdsToRemove = removedIds.filter((id) => hashIds.has(id));
    if (hashIdsToRemove.length > 0) {
      await redis.hdel(SUBMISSIONS_HASH_KEY, ...hashIdsToRemove);
    }

    if (legacyRaw !== null && legacyRaw !== undefined && legacyList.length > 0) {
      const seenLegacyIds = new Set<string>();
      const cleanedLegacy = legacyList.filter((s) => {
        if (!keepIds.has(s.submission_id)) return false;
        if (seenLegacyIds.has(s.submission_id)) return false;
        seenLegacyIds.add(s.submission_id);
        return true;
      });
      if (cleanedLegacy.length !== legacyList.length) {
        if (cleanedLegacy.length === 0) {
          await redis.del(SUBMISSIONS_LEGACY_KEY);
        } else {
          await redis.set(SUBMISSIONS_LEGACY_KEY, cleanedLegacy);
        }
      }
    }

    return removedIds.length;
  });
}

// ---------------- EXAM ATTEMPTS (A3: exam:attempt:<attemptId>, TTL 7 days) ----------------

export interface ExamAttemptRecord {
  attemptId: string;
  studentName: string;
  studentClass: string;
  assignedCode: string;
  questionIds: string[];
  config: ExamConfig;
  examId: string;
  examTitle: string;
  startTime: string;
  durationSeconds: number;
}

function getAttemptKey(attemptId: string): string {
  return `exam:attempt:${attemptId}`;
}

export async function saveExamAttempt(attempt: ExamAttemptRecord): Promise<void> {
  const { pdf_url: _omitPdfUrl, ...safeConfig } = attempt.config;
  const payload: ExamAttemptRecord = {
    ...attempt,
    config: safeConfig as ExamConfig
  };
  await strictRedis(async (redis) => {
    await redis.set(getAttemptKey(attempt.attemptId), payload, { ex: ATTEMPT_TTL_SECONDS });
  });
}

export async function getExamAttemptStrict(attemptId: string): Promise<ExamAttemptRecord | null> {
  return strictRedis(async (redis) => {
    const raw = await redis.get<unknown>(getAttemptKey(attemptId));
    const parsed = parseJsonValue<ExamAttemptRecord>(raw);
    return parsed && parsed.attemptId ? parsed : null;
  });
}

// ---------------- QUESTION BANK ----------------

async function readBankFromRedis(redis: Redis): Promise<Question[]> {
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
}

export async function getQuestionBank(): Promise<Question[]> {
  const res = await withRedis(readBankFromRedis);
  if (res.ok) return res.value;
  return memoryBank.length > 0 ? memoryBank : DEFAULT_QUESTION_BANK;
}

export async function getQuestionBankStrict(): Promise<Question[]> {
  const bank = await strictRedis(readBankFromRedis);
  memoryBank = bank;
  return bank;
}

export async function saveQuestionBank(bank: Question[]): Promise<void> {
  await strictRedis(async (redis) => {
    await redis.set('exam:bank', bank);
  });
  memoryBank = bank;
}

// ---------------- CONFIG ----------------

async function readConfigFromRedis(redis: Redis): Promise<ExamConfig> {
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
}

export async function getExamConfig(): Promise<ExamConfig> {
  const res = await withRedis(readConfigFromRedis);
  if (res.ok) return res.value;
  return memoryConfig;
}

export async function getExamConfigStrict(): Promise<ExamConfig> {
  const config = await strictRedis(readConfigFromRedis);
  memoryConfig = config;
  return config;
}

export async function saveExamConfig(config: ExamConfig): Promise<void> {
  await strictRedis(async (redis) => {
    await redis.set('exam:config', config);
  });
  memoryConfig = config;
}

// ---------------- CLASSES ----------------

async function readClassesFromRedis(redis: Redis): Promise<ClassRoom[]> {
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
}

export async function getClasses(): Promise<ClassRoom[]> {
  const res = await withRedis(readClassesFromRedis);
  if (res.ok) return res.value;

  if (!memoryClassesInitialized) {
    memoryClasses = [...DEFAULT_CLASSES];
    memoryClassesInitialized = true;
  }
  return memoryClasses;
}

export async function getClassesStrict(): Promise<ClassRoom[]> {
  const classes = await strictRedis(readClassesFromRedis);
  memoryClasses = classes;
  memoryClassesInitialized = true;
  return classes;
}

export async function saveClass(classItem: ClassRoom): Promise<ClassRoom[]> {
  const updated = await strictRedis(async (redis) => {
    const current = await readClassesFromRedis(redis);
    const normalizedCode = classItem.code.trim().toUpperCase();
    const existingIdx = current.findIndex(
      (c) => c.id === classItem.id || c.code.trim().toUpperCase() === normalizedCode
    );
    const next = [...current];
    if (existingIdx >= 0) {
      next[existingIdx] = classItem;
    } else {
      next.push(classItem);
    }
    await redis.set('exam:classes', next);
    return next;
  });

  memoryClasses = updated;
  memoryClassesInitialized = true;
  return updated;
}

export async function deleteClass(idOrCode: string, code?: string): Promise<ClassRoom[]> {
  const targetId = idOrCode.trim();
  const targetUpper = targetId.toUpperCase();
  const codeUpper = (code || '').trim().toUpperCase();

  const updated = await strictRedis(async (redis) => {
    const current = await readClassesFromRedis(redis);
    const next = current.filter((c) => {
      const cId = (c.id || '').trim();
      const cCodeUpper = (c.code || '').trim().toUpperCase();
      if (targetId && (cId === targetId || cCodeUpper === targetUpper)) return false;
      if (codeUpper && cCodeUpper === codeUpper) return false;
      return true;
    });
    await redis.set('exam:classes', next);
    return next;
  });

  memoryClasses = updated;
  memoryClassesInitialized = true;
  return updated;
}

// ---------------- TEACHERS ----------------

async function readTeachersFromRedis(redis: Redis): Promise<TeacherAccount[]> {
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
}

export async function getTeachers(): Promise<TeacherAccount[]> {
  const res = await withRedis(readTeachersFromRedis);
  if (res.ok) return res.value;
  return memoryTeachers;
}

export async function getTeachersStrict(): Promise<TeacherAccount[]> {
  const teachers = await strictRedis(readTeachersFromRedis);
  memoryTeachers = teachers;
  return teachers;
}

export async function saveTeacher(teacher: TeacherAccount): Promise<TeacherAccount> {
  const saved = await strictRedis(async (redis) => {
    const current = await readTeachersFromRedis(redis);
    const existingIdx = current.findIndex(
      (t) => t.id === teacher.id || t.username.toLowerCase() === teacher.username.toLowerCase()
    );
    const resolvedTeacher: TeacherAccount =
      existingIdx >= 0
        ? { ...teacher, id: current[existingIdx].id }
        : teacher;
    const next = [...current];
    if (existingIdx >= 0) {
      next[existingIdx] = resolvedTeacher;
    } else {
      next.push(resolvedTeacher);
    }
    await redis.set('exam:teachers', next);
    memoryTeachers = next;
    return resolvedTeacher;
  });
  return saved;
}

export async function deleteTeacher(id: string): Promise<void> {
  const updated = await strictRedis(async (redis) => {
    const current = await readTeachersFromRedis(redis);
    const next = current.filter((t) => t.id !== id);
    await redis.set('exam:teachers', next);
    return next;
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

function getSessionKey(studentClass: string, studentName: string): string {
  return `exam:session:${studentClass.trim().toUpperCase()}:${studentName.trim().toUpperCase()}`;
}

export async function getActiveStudentSessionStrict(
  studentClass: string,
  studentName: string
): Promise<ActiveStudentSession | null> {
  const key = getSessionKey(studentClass, studentName);
  return strictRedis(async (redis) => {
    const raw = await redis.get<unknown>(key);
    const session = parseJsonValue<ActiveStudentSession>(raw);
    return session && session.attemptId ? session : null;
  });
}

export async function saveActiveStudentSession(session: ActiveStudentSession): Promise<void> {
  const key = getSessionKey(session.studentClass, session.studentName);
  const ttl = Math.max(300, (session.durationSeconds || 900) + 600);
  await strictRedis(async (redis) => {
    await redis.set(key, session, { ex: ttl });
  });
}

export async function deleteActiveStudentSession(
  studentClass: string,
  studentName: string
): Promise<void> {
  const key = getSessionKey(studentClass, studentName);
  await withRedis(async (redis) => {
    await redis.del(key);
  });
}
