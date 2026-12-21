import crypto from 'node:crypto';
import type { ClassRoom, ExamConfig } from '../src/types/exam';

export interface AuthTokenPayload {
  id: string;
  role: 'admin' | 'teacher';
  exp: number;
}

const TOKEN_TTL_SECONDS = 12 * 60 * 60; // 12 hours

let runtimeFallbackSecret: string | null = null;

function getAuthSecret(): string {
  const envSecret = process.env.AUTH_SECRET?.trim();
  if (envSecret) {
    return envSecret;
  }

  const redisToken = (
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.KV_REST_API_TOKEN ||
    process.env.UPSTASH_REDIS_REST_KV_TOKEN ||
    ''
  ).trim();

  if (redisToken) {
    return crypto.createHash('sha256').update(`exam-auth:${redisToken}`).digest('hex');
  }

  if (!runtimeFallbackSecret) {
    runtimeFallbackSecret = crypto.randomBytes(32).toString('hex');
  }
  return runtimeFallbackSecret;
}

export function signTeacherToken(input: { id: string; role: 'admin' | 'teacher' }): string {
  const payload: AuthTokenPayload = {
    id: input.id,
    role: input.role === 'admin' ? 'admin' : 'teacher',
    exp: Math.floor(Date.now() / 1000) + TOKEN_TTL_SECONDS
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sigB64 = crypto
    .createHmac('sha256', getAuthSecret())
    .update(payloadB64)
    .digest('base64url');
  return `${payloadB64}.${sigB64}`;
}

export function verifyTeacherToken(token: string | null | undefined): AuthTokenPayload | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return null;

  const expectedSigB64 = crypto
    .createHmac('sha256', getAuthSecret())
    .update(payloadB64)
    .digest('base64url');

  const providedBuf = Buffer.from(sigB64, 'utf8');
  const expectedBuf = Buffer.from(expectedSigB64, 'utf8');
  if (providedBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(providedBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (
      !parsed ||
      typeof parsed.id !== 'string' ||
      (parsed.role !== 'admin' && parsed.role !== 'teacher') ||
      typeof parsed.exp !== 'number'
    ) {
      return null;
    }
    if (parsed.exp <= Math.floor(Date.now() / 1000)) {
      return null;
    }
    return {
      id: parsed.id,
      role: parsed.role,
      exp: parsed.exp
    };
  } catch {
    return null;
  }
}

export function extractBearerToken(req: {
  headers?: Record<string, string | string[] | undefined>;
}): string | null {
  const rawAuth = req.headers?.authorization ?? req.headers?.Authorization;
  const header = Array.isArray(rawAuth) ? rawAuth[0] : rawAuth;
  if (!header || typeof header !== 'string') return null;
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : null;
}

export function getTeacherAuth(req: {
  headers?: Record<string, string | string[] | undefined>;
}): AuthTokenPayload | null {
  return verifyTeacherToken(extractBearerToken(req));
}

export function sanitizePublicConfig(config: ExamConfig): Partial<ExamConfig> {
  const {
    teacher_password: _teacherPassword,
    access_pin: _accessPin,
    pdf_answer_key: _pdfAnswerKey,
    ...publicConfig
  } = config;
  return publicConfig;
}

export function sanitizePublicClasses(
  classes: ClassRoom[]
): Array<Omit<ClassRoom, 'pinCode'> & { hasPin: boolean }> {
  return classes.map((c) => {
    const { pinCode, examConfig, ...rest } = c;
    const hasPin = Boolean(pinCode && pinCode.trim());
    let safeExamConfig = examConfig;
    if (examConfig && typeof examConfig === 'object') {
      const {
        pdf_answer_key: _pdfAnswerKey,
        teacher_password: _teacherPassword,
        access_pin: _accessPin,
        ...restConfig
      } = examConfig;
      safeExamConfig = restConfig;
    }
    return {
      ...rest,
      ...(safeExamConfig !== undefined ? { examConfig: safeExamConfig } : {}),
      hasPin
    };
  });
}
