// Pre-bundled Vercel Serverless Function (AntiCheatExamPro)


// api_src/_storage.ts
import { Redis } from "@upstash/redis";

// src/data/defaultClasses.ts
var DEFAULT_TEACHERS = [
  {
    id: "tc_admin",
    username: "admin",
    password: "admin2026",
    fullName: "Qu\u1EA3n Tr\u1ECB Vi\xEAn (Admin Tr\u01B0\u1EDDng)",
    role: "admin",
    subject: "T\u1EA5t c\u1EA3"
  },
  {
    id: "tc_tin",
    username: "gv_tin",
    password: "tin2026",
    fullName: "Th\u1EA7y/C\xF4 B\u1ED9 M\xF4n Tin H\u1ECDc",
    role: "teacher",
    subject: "Tin h\u1ECDc",
    assignedClasses: ["6G01", "7A1", "7A2"]
  },
  {
    id: "tc_toan",
    username: "gv_toan",
    password: "toan2026",
    fullName: "Th\u1EA7y/C\xF4 B\u1ED9 M\xF4n To\xE1n H\u1ECDc",
    role: "teacher",
    subject: "To\xE1n h\u1ECDc",
    assignedClasses: ["10A1"]
  },
  {
    id: "tc_ly",
    username: "gv_ly",
    password: "ly2026",
    fullName: "Th\u1EA7y/C\xF4 B\u1ED9 M\xF4n V\u1EADt L\xED",
    role: "teacher",
    subject: "V\u1EADt l\xED",
    assignedClasses: ["12A3"]
  },
  {
    id: "tc_hoa",
    username: "gv_hoa",
    password: "hoa2026",
    fullName: "Th\u1EA7y/C\xF4 B\u1ED9 M\xF4n H\xF3a H\u1ECDc",
    role: "teacher",
    subject: "H\xF3a h\u1ECDc"
  },
  {
    id: "tc_sinh",
    username: "gv_sinh",
    password: "sinh2026",
    fullName: "Th\u1EA7y/C\xF4 B\u1ED9 M\xF4n Sinh H\u1ECDc",
    role: "teacher",
    subject: "Sinh h\u1ECDc"
  }
];

// api_src/_storage.ts
var ATTEMPT_TTL_SECONDS = 7 * 24 * 60 * 60;
var redisInstance = null;
var redisInitialized = false;
var redisEnvPresent = false;
var redisCircuitOpenUntil = 0;
var lastRedisError = null;
var lastRedisCallSucceeded = false;
var REDIS_CIRCUIT_COOLDOWN_MS = 3e4;
var memoryTeachers = DEFAULT_TEACHERS;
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
async function readTeachersFromRedis(redis) {
  let teachers = await redis.get("exam:teachers");
  if (typeof teachers === "string") {
    try {
      teachers = JSON.parse(teachers);
    } catch {
      teachers = null;
    }
  }
  if (Array.isArray(teachers) && teachers.length > 0) return teachers;
  return DEFAULT_TEACHERS;
}
async function getTeachers() {
  const res = await withRedis(readTeachersFromRedis);
  if (res.ok) return res.value;
  return memoryTeachers;
}
async function getTeachersStrict() {
  const teachers = await strictRedis(readTeachersFromRedis);
  memoryTeachers = teachers;
  return teachers;
}
async function saveTeacher(teacher) {
  const saved = await strictRedis(async (redis) => {
    const current = await readTeachersFromRedis(redis);
    const existingIdx = current.findIndex(
      (t) => t.id === teacher.id || t.username.toLowerCase() === teacher.username.toLowerCase()
    );
    const resolvedTeacher = existingIdx >= 0 ? { ...teacher, id: current[existingIdx].id } : teacher;
    const next = [...current];
    if (existingIdx >= 0) {
      next[existingIdx] = resolvedTeacher;
    } else {
      next.push(resolvedTeacher);
    }
    await redis.set("exam:teachers", next);
    memoryTeachers = next;
    return resolvedTeacher;
  });
  return saved;
}
async function deleteTeacher(id) {
  const updated = await strictRedis(async (redis) => {
    const current = await readTeachersFromRedis(redis);
    const next = current.filter((t) => t.id !== id);
    await redis.set("exam:teachers", next);
    return next;
  });
  memoryTeachers = updated;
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

// api_src/teachers.ts
async function handler(req, res) {
  try {
    if (handleCors(req, res)) return;
    const auth = getTeacherAuth(req);
    if (!auth) {
      return sendJson(res, 401, { error: "Ch\u01B0a \u0111\u0103ng nh\u1EADp ho\u1EB7c phi\xEAn gi\xE1o vi\xEAn \u0111\xE3 h\u1EBFt h\u1EA1n." });
    }
    const method = (req.method || "GET").toUpperCase();
    if (method === "GET") {
      const teachers = await getTeachers();
      const safeList = teachers.map(({ password: _, ...rest }) => rest);
      return sendJson(res, 200, safeList);
    }
    if (method === "POST") {
      if (auth.role !== "admin") {
        return sendJson(res, 403, { error: "Ch\u1EC9 Qu\u1EA3n tr\u1ECB vi\xEAn (Admin) m\u1EDBi c\xF3 quy\u1EC1n qu\u1EA3n l\xFD t\xE0i kho\u1EA3n gi\xE1o vi\xEAn." });
      }
      const body = await parseJsonBody(req);
      const { id, username, password, fullName, role, subject, assignedClasses } = body;
      if (!username || !password || !fullName) {
        return sendJson(res, 400, { error: "Vui l\xF2ng \u0111i\u1EC1n \u0111\u1EE7 T\xEAn \u0111\u0103ng nh\u1EADp, M\u1EADt kh\u1EA9u v\xE0 H\u1ECD t\xEAn" });
      }
      const teacherAccount = {
        id: id || `tc_${Date.now()}`,
        username: username.trim(),
        password: password.trim(),
        fullName: fullName.trim(),
        role: role === "admin" ? "admin" : "teacher",
        subject: subject || "Tin h\u1ECDc",
        assignedClasses: assignedClasses || []
      };
      const saved = await saveTeacher(teacherAccount);
      const { password: _, ...safe } = saved;
      return sendJson(res, 200, { success: true, teacher: safe });
    }
    if (method === "DELETE") {
      if (auth.role !== "admin") {
        return sendJson(res, 403, { error: "Ch\u1EC9 Qu\u1EA3n tr\u1ECB vi\xEAn (Admin) m\u1EDBi c\xF3 quy\u1EC1n x\xF3a t\xE0i kho\u1EA3n gi\xE1o vi\xEAn." });
      }
      const url = new URL(req.url || "", `http://${req.headers.host || "localhost"}`);
      const id = url.searchParams.get("id");
      const pathSegments = url.pathname.split("/").filter(Boolean);
      const lastSegment = pathSegments[pathSegments.length - 1];
      const pathId = lastSegment && lastSegment !== "teachers" ? decodeURIComponent(lastSegment) : null;
      let body = {};
      if (!id && !pathId) {
        body = await parseJsonBody(req);
      }
      const targetId = id || pathId || body?.id;
      if (!targetId) {
        return sendJson(res, 400, { error: "Thi\u1EBFu ID gi\xE1o vi\xEAn c\u1EA7n x\xF3a" });
      }
      const currentTeachers = await getTeachersStrict();
      if (targetId === "tc_admin" || targetId === currentTeachers[0]?.id) {
        return sendJson(res, 400, { error: "Kh\xF4ng th\u1EC3 x\xF3a t\xE0i kho\u1EA3n Qu\u1EA3n tr\u1ECB vi\xEAn m\u1EB7c \u0111\u1ECBnh!" });
      }
      await deleteTeacher(targetId);
      return sendJson(res, 200, { success: true });
    }
    return sendJson(res, 405, { error: "Method Not Allowed" });
  } catch (err) {
    console.error("API Error in /api/teachers:", err);
    return sendApiError(res, err);
  }
}
export {
  handler as default
};
