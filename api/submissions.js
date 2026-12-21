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
async function upsertSubmission(sub) {
  await strictRedis(async (redis) => {
    await redis.hset(SUBMISSIONS_HASH_KEY, { [sub.submission_id]: sub });
  });
}
async function deleteSubmission(id) {
  return strictRedis(async (redis) => {
    const candidateFields = id.startsWith("sub_") ? [id] : [id, `sub_${id}`];
    let hashRemovedCount = Number(await redis.hdel(SUBMISSIONS_HASH_KEY, ...candidateFields)) || 0;
    if (hashRemovedCount === 0) {
      const hashVals = await redis.hvals(SUBMISSIONS_HASH_KEY);
      if (Array.isArray(hashVals)) {
        const matchingIds = [];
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
    let legacyRemoved = false;
    const legacyRaw = await redis.get(SUBMISSIONS_LEGACY_KEY);
    if (legacyRaw !== null && legacyRaw !== void 0) {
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
async function clearSubmissions() {
  await strictRedis(async (redis) => {
    await redis.del(SUBMISSIONS_HASH_KEY, SUBMISSIONS_LEGACY_KEY);
  });
}
async function deduplicateSubmissions() {
  return strictRedis(async (redis) => {
    const [hashVals, legacyRaw] = await Promise.all([
      redis.hvals(SUBMISSIONS_HASH_KEY),
      redis.get(SUBMISSIONS_LEGACY_KEY)
    ]);
    const hashIds = /* @__PURE__ */ new Set();
    const byId = /* @__PURE__ */ new Map();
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
    const seenKeys = /* @__PURE__ */ new Set();
    const keepIds = /* @__PURE__ */ new Set();
    const removedIds = [];
    for (const sub of sorted) {
      const key = `${(sub.student_name || "").trim().toLowerCase()}_${(sub.student_class || "").trim().toLowerCase()}_${sub.assigned_code || ""}_${sub.exam_id || "default"}`;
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
    if (legacyRaw !== null && legacyRaw !== void 0 && legacyList.length > 0) {
      const seenLegacyIds = /* @__PURE__ */ new Set();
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

// api_src/submissions.ts
async function handler(req, res) {
  try {
    if (handleCors(req, res)) return;
    const auth = getTeacherAuth(req);
    if (!auth) {
      return sendJson(res, 401, { error: "Ch\u01B0a \u0111\u0103ng nh\u1EADp ho\u1EB7c phi\xEAn gi\xE1o vi\xEAn \u0111\xE3 h\u1EBFt h\u1EA1n." });
    }
    const method = (req.method || "GET").toUpperCase();
    const url = new URL(req.url || "", `http://${req.headers.host || "localhost"}`);
    const queryId = url.searchParams.get("id");
    const pathSegments = url.pathname.split("/").filter(Boolean);
    const lastSegment = pathSegments[pathSegments.length - 1];
    const pathId = lastSegment && lastSegment !== "submissions" ? decodeURIComponent(lastSegment) : null;
    if (method === "GET") {
      const list = await getSubmissions();
      return sendJson(res, 200, list);
    }
    if (method === "DELETE") {
      let body = {};
      if (!queryId && !pathId) {
        body = await parseJsonBody(req);
      }
      const targetId = queryId || pathId || body?.id;
      if (targetId) {
        await deleteSubmission(targetId);
        return sendJson(res, 200, { success: true, message: `Submission ${targetId} deleted` });
      }
      await clearSubmissions();
      return sendJson(res, 200, { success: true, message: "All submissions cleared" });
    }
    if (method === "POST") {
      if (queryId === "deduplicate" || pathId === "deduplicate") {
        const removedCount = await deduplicateSubmissions();
        return sendJson(res, 200, { success: true, removedCount });
      }
      const body = await parseJsonBody(req);
      if (body && body.submission_id) {
        await upsertSubmission(body);
        return sendJson(res, 200, { success: true, submission: body });
      }
      return sendJson(res, 400, { error: "Invalid submission record" });
    }
    return sendJson(res, 405, { error: "Method Not Allowed" });
  } catch (err) {
    console.error("API Error in /api/submissions:", err);
    return sendApiError(res, err);
  }
}
export {
  handler as default
};
