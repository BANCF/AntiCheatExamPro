// Pre-bundled Vercel Serverless Function (AntiCheatExamPro)


// api_src/_storage.ts
import { Redis } from "@upstash/redis";

// src/data/defaultQuestionBank.ts
var DEFAULT_EXAM_CONFIG = {
  exam_id: "exam_tin7_giuaki1",
  title: "\u0110\u1EC1 C\u01B0\u01A1ng \xD4n T\u1EADp Gi\u1EEFa H\u1ECDc K\xEC I - M\xF4n Tin H\u1ECDc 7",
  duration_minutes: 45,
  max_violations_allowed: 3,
  total_questions_to_pick: 20,
  distribution: {
    single_choice: 16,
    true_false: 4
  },
  access_pin: "",
  teacher_password: "admin2026",
  variants_count: 12,
  base_code: 101,
  session_salt: 2026
};

// api_src/_storage.ts
var ATTEMPT_TTL_SECONDS = 7 * 24 * 60 * 60;
var redisInstance = null;
var redisInitialized = false;
var redisEnvPresent = false;
var redisCircuitOpenUntil = 0;
var lastRedisError = null;
var lastRedisCallSucceeded = false;
var REDIS_CIRCUIT_COOLDOWN_MS = 3e4;
var memoryConfig = DEFAULT_EXAM_CONFIG;
var StorageUnavailableError = class extends Error {
  code = "STORAGE_DOWN";
  constructor(message = "H\u1EC7 th\u1ED1ng l\u01B0u tr\u1EEF t\u1EA1m th\u1EDDi kh\xF4ng kh\u1EA3 d\u1EE5ng. Vui l\xF2ng th\u1EED l\u1EA1i sau \xEDt gi\xE2y!") {
    super(message);
    this.name = "StorageUnavailableError";
  }
};
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
function getRedisEnv() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_KV_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_KV_TOKEN;
  return { url, token };
}
function sanitizeRedisError(err) {
  const raw = err?.cause?.code && err?.message ? `${err.message} (${err.cause.code})` : err?.message || String(err || "Unknown Redis error");
  return raw.replace(/https?:\/\/[^\s"'<>]+/gi, "[redacted-url]").replace(/Bearer\s+[^\s"'<>]+/gi, "Bearer [redacted]").replace(/token=[^\s&"'<>]+/gi, "token=[redacted]").slice(0, 160);
}
function getRedis() {
  if (redisInitialized) return redisInstance;
  const { url, token } = getRedisEnv();
  redisEnvPresent = Boolean(url && token);
  if (url && token) {
    try {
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
      console.error("\u274C Failed to initialize Upstash Redis:", lastRedisError);
      redisInstance = null;
    }
  } else {
    lastRedisError = "Missing UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN";
    lastRedisCallSucceeded = false;
    console.warn("\u26A0\uFE0F No Upstash Redis env detected.");
    redisInstance = null;
  }
  redisInitialized = true;
  return redisInstance;
}
async function withRedis(op) {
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
    console.error("Redis operation failed (circuit opened 30s):", lastRedisError);
    return { ok: false };
  }
}
async function strictRedis(op) {
  const redis = getRedis();
  if (!redis) {
    lastRedisCallSucceeded = false;
    throw new StorageUnavailableError("Ch\u01B0a c\u1EA5u h\xECnh k\u1EBFt n\u1ED1i c\u01A1 s\u1EDF d\u1EEF li\u1EC7u (Redis).");
  }
  const delays = [200, 500];
  let lastErr = null;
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
    `Kh\xF4ng th\u1EC3 k\u1EBFt n\u1ED1i c\u01A1 s\u1EDF d\u1EEF li\u1EC7u l\u01B0u tr\u1EEF: ${sanitizeRedisError(lastErr)}`
  );
}
function handleCors(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS, PUT");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Expose-Headers", "X-Storage-Persistent");
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
  if ((req.method || "").toUpperCase() === "OPTIONS") {
    res.statusCode = 200;
    res.end();
    return true;
  }
  return false;
}
async function parseJsonBody(req) {
  if (Buffer.isBuffer(req.body)) {
    try {
      return JSON.parse(req.body.toString("utf-8"));
    } catch {
      return {};
    }
  }
  if (req.body && typeof req.body === "object") {
    return req.body;
  }
  if (typeof req.body === "string") {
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
    let raw = "";
    const timer = setTimeout(() => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    }, 1500);
    req.on("data", (chunk) => {
      raw += chunk;
    });
    req.on("end", () => {
      clearTimeout(timer);
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    });
    req.on("error", () => {
      clearTimeout(timer);
      resolve({});
    });
  });
}
function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS, PUT");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Expose-Headers", "X-Storage-Persistent");
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
  res.end(JSON.stringify(data));
}
function sendApiError(res, err, fallbackMessage = "Internal Server Error") {
  if (err instanceof StorageUnavailableError) {
    res.setHeader("X-Storage-Persistent", "false");
    return sendJson(res, 503, { error: err.message, code: "STORAGE_DOWN" });
  }
  return sendJson(res, 500, { error: err?.message || fallbackMessage });
}
async function readConfigFromRedis(redis) {
  let config = await redis.get("exam:config");
  if (typeof config === "string") {
    try {
      config = JSON.parse(config);
    } catch {
      config = null;
    }
  }
  if (config && config.title) return config;
  return DEFAULT_EXAM_CONFIG;
}
async function getExamConfig() {
  const res = await withRedis(readConfigFromRedis);
  if (res.ok) return res.value;
  return memoryConfig;
}
async function getExamConfigStrict() {
  const config = await strictRedis(readConfigFromRedis);
  memoryConfig = config;
  return config;
}
async function saveExamConfig(config) {
  await strictRedis(async (redis) => {
    await redis.set("exam:config", config);
  });
  memoryConfig = config;
}

// api_src/_auth.ts
import crypto from "node:crypto";
var TOKEN_TTL_SECONDS = 12 * 60 * 60;
var runtimeFallbackSecret = null;
function getAuthSecret() {
  const envSecret = process.env.AUTH_SECRET?.trim();
  if (envSecret) {
    return envSecret;
  }
  const redisToken = (process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_KV_TOKEN || "").trim();
  if (redisToken) {
    return crypto.createHash("sha256").update(`exam-auth:${redisToken}`).digest("hex");
  }
  if (!runtimeFallbackSecret) {
    runtimeFallbackSecret = crypto.randomBytes(32).toString("hex");
  }
  return runtimeFallbackSecret;
}
function verifyTeacherToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return null;
  const expectedSigB64 = crypto.createHmac("sha256", getAuthSecret()).update(payloadB64).digest("base64url");
  const providedBuf = Buffer.from(sigB64, "utf8");
  const expectedBuf = Buffer.from(expectedSigB64, "utf8");
  if (providedBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(providedBuf, expectedBuf)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
    if (!parsed || typeof parsed.id !== "string" || parsed.role !== "admin" && parsed.role !== "teacher" || typeof parsed.exp !== "number") {
      return null;
    }
    if (parsed.exp <= Math.floor(Date.now() / 1e3)) {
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
function extractBearerToken(req) {
  const rawAuth = req.headers?.authorization ?? req.headers?.Authorization;
  const header = Array.isArray(rawAuth) ? rawAuth[0] : rawAuth;
  if (!header || typeof header !== "string") return null;
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : null;
}
function getTeacherAuth(req) {
  return verifyTeacherToken(extractBearerToken(req));
}
function sanitizePublicConfig(config) {
  const {
    teacher_password: _teacherPassword,
    access_pin: _accessPin,
    pdf_answer_key: _pdfAnswerKey,
    ...publicConfig
  } = config;
  return publicConfig;
}

// api_src/config.ts
async function handler(req, res) {
  try {
    if (handleCors(req, res)) return;
    const method = (req.method || "GET").toUpperCase();
    if (method === "GET") {
      const config = await getExamConfig();
      const auth = getTeacherAuth(req);
      if (auth) {
        return sendJson(res, 200, config);
      }
      return sendJson(res, 200, sanitizePublicConfig(config));
    }
    if (method === "POST") {
      const auth = getTeacherAuth(req);
      if (!auth) {
        return sendJson(res, 401, { error: "Ch\u01B0a \u0111\u0103ng nh\u1EADp ho\u1EB7c phi\xEAn gi\xE1o vi\xEAn \u0111\xE3 h\u1EBFt h\u1EA1n." });
      }
      const body = await parseJsonBody(req);
      if (!body || !body.title) {
        return sendJson(res, 400, { error: "Invalid config payload" });
      }
      const existing = await getExamConfigStrict();
      const mergedConfig = {
        ...body,
        teacher_password: body.teacher_password !== void 0 ? body.teacher_password : existing.teacher_password,
        access_pin: body.access_pin !== void 0 ? body.access_pin : existing.access_pin,
        pdf_answer_key: body.pdf_answer_key !== void 0 ? body.pdf_answer_key : existing.pdf_answer_key
      };
      await saveExamConfig(mergedConfig);
      return sendJson(res, 200, { success: true, config: mergedConfig });
    }
    return sendJson(res, 405, { error: "Method Not Allowed" });
  } catch (err) {
    console.error("API Error in /api/config:", err);
    return sendApiError(res, err);
  }
}
export {
  handler as default
};
