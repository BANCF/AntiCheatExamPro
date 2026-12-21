// Pre-bundled Vercel Serverless Function (AntiCheatExamPro)


// api_src/_storage.ts
import { Redis } from "@upstash/redis";
var SUBMISSIONS_HASH_KEY = "exam:submissions:h";
var SUBMISSIONS_LEGACY_KEY = "exam:submissions";
var ATTEMPT_TTL_SECONDS = 7 * 24 * 60 * 60;
var redisInstance = null;
var redisInitialized = false;
var redisEnvPresent = false;
var redisCircuitOpenUntil = 0;
var lastRedisError = null;
var lastRedisCallSucceeded = false;
var REDIS_CIRCUIT_COOLDOWN_MS = 3e4;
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
async function checkRedisHealth() {
  const { url, token } = getRedisEnv();
  const envPresent = Boolean(url && token);
  if (!envPresent || !url || !token) {
    lastRedisCallSucceeded = false;
    lastRedisError = "Missing UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN";
    return { envPresent: false, connected: false, error: lastRedisError, latencyMs: 0 };
  }
  getRedis();
  const t0 = Date.now();
  try {
    const pingClient = new Redis({ url, token, retry: false });
    const pingPromise = pingClient.ping();
    const timeoutPromise = new Promise(
      (_, reject) => setTimeout(() => reject(new Error("Redis ping timeout (>2000ms)")), 2e3)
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
function parseJsonValue(raw) {
  if (raw === null || raw === void 0) return null;
  if (typeof raw === "string") {
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }
  if (typeof raw === "object") {
    return raw;
  }
  return null;
}
function parseSubmission(raw) {
  const parsed = parseJsonValue(raw);
  if (parsed && typeof parsed.submission_id === "string" && parsed.submission_id) {
    return parsed;
  }
  return null;
}
function parseLegacySubmissionList(raw) {
  let list = raw;
  if (typeof list === "string") {
    try {
      list = JSON.parse(list);
    } catch {
      list = [];
    }
  }
  if (!Array.isArray(list)) return [];
  const out = [];
  for (const item of list) {
    const parsed = parseSubmission(item);
    if (parsed) out.push(parsed);
  }
  return out;
}
async function getSubmissions() {
  return strictRedis(async (redis) => {
    const [hashVals, legacyRaw] = await Promise.all([
      redis.hvals(SUBMISSIONS_HASH_KEY),
      redis.get(SUBMISSIONS_LEGACY_KEY)
    ]);
    const byId = /* @__PURE__ */ new Map();
    for (const sub of parseLegacySubmissionList(legacyRaw)) {
      byId.set(sub.submission_id, sub);
    }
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

// api_src/health.ts
async function handler(req, res) {
  try {
    if (handleCors(req, res)) return;
    const health = await checkRedisHealth();
    let totalSubmissions = 0;
    if (health.connected) {
      try {
        const submissions = await getSubmissions();
        totalSubmissions = submissions.length;
      } catch {
        totalSubmissions = 0;
      }
    }
    res.setHeader("X-Storage-Persistent", String(health.connected));
    return sendJson(res, 200, {
      status: "ok",
      platform: "Vercel Serverless",
      redis_env_present: health.envPresent,
      redis_connected: health.connected,
      redis_error: health.error,
      redis_latency_ms: health.latencyMs,
      total_submissions: totalSubmissions,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  } catch (err) {
    res.setHeader("X-Storage-Persistent", "false");
    return sendJson(res, 200, {
      status: "fallback",
      platform: "Vercel Serverless",
      redis_env_present: false,
      redis_connected: false,
      redis_error: err?.message || "Health check failed",
      redis_latency_ms: 0,
      total_submissions: 0,
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  }
}
export {
  handler as default
};
