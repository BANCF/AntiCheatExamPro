// Pre-bundled Vercel Serverless Function (AntiCheatExamPro)


// api_src/_storage.ts
import { Redis } from "@upstash/redis";
var redisInstance = null;
var redisInitialized = false;
var redisEnvPresent = false;
var redisCircuitOpenUntil = 0;
var lastRedisError = null;
var lastRedisCallSucceeded = false;
var REDIS_CIRCUIT_COOLDOWN_MS = 3e4;
var memorySubmissions = [];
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
    console.warn("\u26A0\uFE0F No Upstash Redis env detected. Using in-memory fallback.");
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
async function getSubmissions() {
  const res = await withRedis(async (redis) => {
    let list = await redis.get("exam:submissions");
    if (typeof list === "string") {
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

// api_src/health.ts
async function handler(req, res) {
  try {
    if (handleCors(req, res)) return;
    const health = await checkRedisHealth();
    let totalSubmissions = 0;
    if (health.connected) {
      const submissions = await getSubmissions();
      totalSubmissions = submissions.length;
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
