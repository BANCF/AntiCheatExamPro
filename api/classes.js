// Pre-bundled Vercel Serverless Function (AntiCheatExamPro)


// api_src/_storage.ts
import { Redis } from "@upstash/redis";

// src/data/defaultClasses.ts
var DEFAULT_CLASSES = [
  {
    id: "cls_6ontap",
    code: "6ONTAP",
    name: "L\u1EDBp 6 - \xD4n T\u1EADp Th\u01B0\u1EDDng Xuy\xEAn (Test)",
    grade: "L\u1EDBp 6",
    subject: "Tin h\u1ECDc",
    teacherName: "Th\u1EA7y/C\xF4 B\u1ED9 M\xF4n Tin H\u1ECDc",
    pinCode: "6666",
    examTitle: "\u0110\u1EC1 \xD4n T\u1EADp Th\u01B0\u1EDDng Xuy\xEAn - Tin H\u1ECDc 6",
    examConfig: {
      duration_minutes: 45,
      total_questions_to_pick: 20,
      target_grade: "L\u1EDBp 6",
      target_subject: "Tin h\u1ECDc",
      target_term: "\xD4n t\u1EADp th\u01B0\u1EDDng xuy\xEAn",
      exam_mode: "bank",
      distribution: {
        single_choice: 16,
        true_false: 4
      }
    },
    isActive: true,
    description: "\u0110\u1EC1 \xF4n t\u1EADp th\u01B0\u1EDDng xuy\xEAn Tin h\u1ECDc 6 (Ng\xE2n h\xE0ng 50 c\xE2u: 44 tr\u1EAFc nghi\u1EC7m \u0111\u01A1n + 6 tr\u1EAFc nghi\u1EC7m \u0111\xFAng/sai)"
  },
  {
    id: "cls_6g01",
    code: "6G01",
    name: "L\u1EDBp 6G01 - Tin H\u1ECDc 6",
    grade: "L\u1EDBp 6",
    subject: "Tin h\u1ECDc",
    teacherName: "Th\u1EA7y/C\xF4 B\u1ED9 M\xF4n Tin H\u1ECDc",
    pinCode: "6001",
    examTitle: "\u0110\u1EC1 \xD4n T\u1EADp Th\u01B0\u1EDDng Xuy\xEAn - Tin H\u1ECDc 6 (L\u1EDBp 6G01)",
    examConfig: {
      duration_minutes: 45,
      total_questions_to_pick: 20,
      target_grade: "L\u1EDBp 6",
      target_subject: "Tin h\u1ECDc",
      target_term: "\xD4n t\u1EADp th\u01B0\u1EDDng xuy\xEAn",
      exam_mode: "bank",
      distribution: {
        single_choice: 16,
        true_false: 4
      }
    },
    isActive: true,
    description: "\u0110\u1EC1 thi \xF4n t\u1EADp th\u01B0\u1EDDng xuy\xEAn Tin h\u1ECDc 6 (16 tr\u1EAFc nghi\u1EC7m + 4 \u0111\xFAng/sai)"
  },
  {
    id: "cls_7a1",
    code: "7A1",
    name: "L\u1EDBp 7A1 - Tin H\u1ECDc 7",
    grade: "L\u1EDBp 7",
    subject: "Tin h\u1ECDc",
    teacherName: "Th\u1EA7y/C\xF4 B\u1ED9 M\xF4n Tin H\u1ECDc",
    pinCode: "2026",
    examTitle: "Ki\u1EC3m Tra Tin H\u1ECDc 7 - H\u1ECDc K\xEC II (L\u1EDBp 7A1)",
    examConfig: {
      duration_minutes: 15,
      total_questions_to_pick: 10,
      target_grade: "L\u1EDBp 7",
      target_subject: "Tin h\u1ECDc",
      exam_mode: "bank",
      distribution: {
        single_choice: 8,
        true_false: 2
      }
    },
    isActive: true,
    description: "B\xE0i thi tr\u1EAFc nghi\u1EC7m kh\xE1ch quan ng\u1EABu nhi\xEAn h\xF3a \u0111\u1EC1 cho l\u1EDBp 7A1"
  },
  {
    id: "cls_7a2",
    code: "7A2",
    name: "L\u1EDBp 7A2 - Tin H\u1ECDc 7",
    grade: "L\u1EDBp 7",
    subject: "Tin h\u1ECDc",
    teacherName: "Th\u1EA7y/C\xF4 B\u1ED9 M\xF4n Tin H\u1ECDc",
    pinCode: "7226",
    examTitle: "Ki\u1EC3m Tra Tin H\u1ECDc 7 - \u0110\u1EC1 S\u1ED1 2 (L\u1EDBp 7A2)",
    examConfig: {
      duration_minutes: 15,
      total_questions_to_pick: 10,
      target_grade: "L\u1EDBp 7",
      target_subject: "Tin h\u1ECDc",
      exam_mode: "bank",
      distribution: {
        single_choice: 8,
        true_false: 2
      }
    },
    isActive: true,
    description: "B\xE0i thi tr\u1EAFc nghi\u1EC7m ri\xEAng bi\u1EC7t cho h\u1ECDc sinh l\u1EDBp 7A2"
  },
  {
    id: "cls_7c",
    code: "7C",
    name: "L\u1EDBp 7C - Tin H\u1ECDc 7",
    grade: "L\u1EDBp 7",
    subject: "Tin h\u1ECDc",
    teacherName: "Th\u1EA7y/C\xF4 B\u1ED9 M\xF4n Tin H\u1ECDc",
    pinCode: "7007",
    examTitle: "\u0110\u1EC1 Thi Gi\u1EEFa H\u1ECDc K\xEC 1 - Tin H\u1ECDc 7 (L\u1EDBp 7C)",
    examConfig: {
      duration_minutes: 45,
      total_questions_to_pick: 34,
      target_grade: "L\u1EDBp 7",
      target_subject: "Tin h\u1ECDc",
      target_term: "Gi\u1EEFa k\xEC I",
      exam_mode: "bank",
      distribution: {
        single_choice: 32,
        true_false: 2,
        single_choice_points: 8,
        true_false_points: 2
      }
    },
    isActive: true,
    description: "\u0110\u1EC1 thi Gi\u1EEFa h\u1ECDc k\xEC 1 m\xF4n Tin h\u1ECDc 7 ch\xEDnh th\u1EE9c (32 c\xE2u tr\u1EAFc nghi\u1EC7m 8.0\u0111 + 2 c\xE2u \u0111\xFAng/sai 2.0\u0111, Th\u1EDDi gian 45 ph\xFAt)"
  },
  {
    id: "cls_10a1",
    code: "10A1",
    name: "L\u1EDBp 10A1 - To\xE1n H\u1ECDc 10",
    grade: "L\u1EDBp 10",
    subject: "To\xE1n h\u1ECDc",
    teacherName: "Th\u1EA7y/C\xF4 B\u1ED9 M\xF4n To\xE1n H\u1ECDc",
    pinCode: "1010",
    examTitle: "Ki\u1EC3m Tra \u0110\u1EA1i S\u1ED1 & H\xECnh H\u1ECDc 10 (L\u1EDBp 10A1)",
    examConfig: {
      duration_minutes: 45,
      total_questions_to_pick: 20,
      target_grade: "L\u1EDBp 10",
      target_subject: "To\xE1n h\u1ECDc",
      exam_mode: "bank",
      distribution: {
        single_choice: 16,
        true_false: 4
      }
    },
    isActive: true,
    description: "Ph\xF2ng thi To\xE1n l\u1EDBp 10A1 c\xF3 c\xF4ng th\u1EE9c LaTeX"
  },
  {
    id: "cls_12a3",
    code: "12A3",
    name: "L\u1EDBp 12A3 - V\u1EADt L\xED 12",
    grade: "L\u1EDBp 12",
    subject: "V\u1EADt l\xED",
    teacherName: "Th\u1EA7y/C\xF4 B\u1ED9 M\xF4n V\u1EADt L\xED",
    pinCode: "1234",
    examTitle: "Ki\u1EC3m Tra Chuy\xEAn \u0110\u1EC1 S\xF3ng \xC1nh S\xE1ng (L\u1EDBp 12A3)",
    examConfig: {
      duration_minutes: 45,
      total_questions_to_pick: 25,
      target_grade: "L\u1EDBp 12",
      target_subject: "V\u1EADt l\xED",
      exam_mode: "bank",
      distribution: {
        single_choice: 20,
        true_false: 5
      }
    },
    isActive: true,
    description: "Ph\xF2ng thi V\u1EADt l\xED 12A3 ch\u1ED1ng gian l\u1EADn \u0111a l\u1EDBp"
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
var memoryClasses = [];
var memoryClassesInitialized = false;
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
function isStoragePersistent() {
  return getRedis() !== null && lastRedisCallSucceeded;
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
async function readClassesFromRedis(redis) {
  let classes = await redis.get("exam:classes");
  if (typeof classes === "string") {
    try {
      classes = JSON.parse(classes);
    } catch {
      classes = null;
    }
  }
  if (classes === null || classes === void 0) {
    await redis.set("exam:classes", DEFAULT_CLASSES);
    return [...DEFAULT_CLASSES];
  }
  if (Array.isArray(classes)) {
    return classes;
  }
  return [...DEFAULT_CLASSES];
}
async function getClasses() {
  const res = await withRedis(readClassesFromRedis);
  if (res.ok) return res.value;
  if (!memoryClassesInitialized) {
    memoryClasses = [...DEFAULT_CLASSES];
    memoryClassesInitialized = true;
  }
  return memoryClasses;
}
async function getClassesStrict() {
  const classes = await strictRedis(readClassesFromRedis);
  memoryClasses = classes;
  memoryClassesInitialized = true;
  return classes;
}
async function saveClass(classItem) {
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
    await redis.set("exam:classes", next);
    return next;
  });
  memoryClasses = updated;
  memoryClassesInitialized = true;
  return updated;
}
async function deleteClass(idOrCode, code) {
  const targetId = idOrCode.trim();
  const targetUpper = targetId.toUpperCase();
  const codeUpper = (code || "").trim().toUpperCase();
  const updated = await strictRedis(async (redis) => {
    const current = await readClassesFromRedis(redis);
    const next = current.filter((c) => {
      const cId = (c.id || "").trim();
      const cCodeUpper = (c.code || "").trim().toUpperCase();
      if (targetId && (cId === targetId || cCodeUpper === targetUpper)) return false;
      if (codeUpper && cCodeUpper === codeUpper) return false;
      return true;
    });
    await redis.set("exam:classes", next);
    return next;
  });
  memoryClasses = updated;
  memoryClassesInitialized = true;
  return updated;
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
function sanitizePublicClasses(classes) {
  return classes.map((c) => {
    const { pinCode, examConfig, ...rest } = c;
    const hasPin = Boolean(pinCode && pinCode.trim());
    let safeExamConfig = examConfig;
    if (examConfig && typeof examConfig === "object") {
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
      ...safeExamConfig !== void 0 ? { examConfig: safeExamConfig } : {},
      hasPin
    };
  });
}

// api_src/classes.ts
async function handler(req, res) {
  try {
    if (handleCors(req, res)) return;
    const method = (req.method || "GET").toUpperCase();
    if (method === "GET") {
      const classes = await getClasses();
      const persistent = isStoragePersistent();
      res.setHeader("X-Storage-Persistent", String(persistent));
      const auth = getTeacherAuth(req);
      if (auth) {
        return sendJson(res, 200, classes);
      }
      return sendJson(res, 200, sanitizePublicClasses(classes));
    }
    if (method === "POST") {
      const auth = getTeacherAuth(req);
      if (!auth) {
        return sendJson(res, 401, { error: "Ch\u01B0a \u0111\u0103ng nh\u1EADp ho\u1EB7c phi\xEAn gi\xE1o vi\xEAn \u0111\xE3 h\u1EBFt h\u1EA1n." });
      }
      const body = await parseJsonBody(req);
      const {
        id,
        code,
        name,
        grade,
        subject,
        teacherName,
        pinCode,
        examTitle,
        examConfig,
        isActive,
        description,
        createdAt
      } = body;
      if (!code || !name) {
        return sendJson(res, 400, { error: "M\xE3 l\u1EDBp v\xE0 T\xEAn l\u1EDBp l\xE0 b\u1EAFt bu\u1ED9c!" });
      }
      const classes = await getClassesStrict();
      const normalizedCode = code.trim().toUpperCase();
      const existing = classes.find(
        (c) => id && c.id === id || c.code.trim().toUpperCase() === normalizedCode
      );
      const resolvedPinCode = pinCode !== void 0 ? String(pinCode).trim() : existing ? existing.pinCode : "2026";
      const existingExamCfg = existing?.examConfig || {};
      const resolvedExamConfig = examConfig !== void 0 && examConfig && typeof examConfig === "object" ? {
        ...examConfig,
        ...examConfig.pdf_answer_key === void 0 && existingExamCfg.pdf_answer_key !== void 0 ? { pdf_answer_key: existingExamCfg.pdf_answer_key } : {},
        ...examConfig.teacher_password === void 0 && existingExamCfg.teacher_password !== void 0 ? { teacher_password: existingExamCfg.teacher_password } : {},
        ...examConfig.access_pin === void 0 && existingExamCfg.access_pin !== void 0 ? { access_pin: existingExamCfg.access_pin } : {}
      } : existingExamCfg;
      const classItem = {
        id: id || existing?.id || `cls_${Date.now()}`,
        code: normalizedCode,
        name: name.trim(),
        grade: grade || existing?.grade || "L\u1EDBp 6",
        subject: subject || existing?.subject || "Tin h\u1ECDc",
        teacherName: teacherName || existing?.teacherName || "Gi\xE1o vi\xEAn b\u1ED9 m\xF4n",
        pinCode: resolvedPinCode,
        examTitle: examTitle?.trim() || existing?.examTitle || `Ki\u1EC3m tra ${subject || "B\u1ED9 m\xF4n"} - ${normalizedCode}`,
        examConfig: resolvedExamConfig,
        isActive: isActive !== void 0 ? Boolean(isActive) : existing?.isActive ?? true,
        description: description !== void 0 ? description : existing?.description || "",
        createdAt: existing ? existing.createdAt : createdAt || (/* @__PURE__ */ new Date()).toISOString()
      };
      const updatedClasses = await saveClass(classItem);
      const persistent = isStoragePersistent();
      res.setHeader("X-Storage-Persistent", String(persistent));
      return sendJson(res, 200, { success: true, classItem, classes: updatedClasses, persistent });
    }
    if (method === "DELETE") {
      const auth = getTeacherAuth(req);
      if (!auth) {
        return sendJson(res, 401, { error: "Ch\u01B0a \u0111\u0103ng nh\u1EADp ho\u1EB7c phi\xEAn gi\xE1o vi\xEAn \u0111\xE3 h\u1EBFt h\u1EA1n." });
      }
      const url = new URL(req.url || "", `http://${req.headers.host || "localhost"}`);
      const id = url.searchParams.get("id");
      const code = url.searchParams.get("code");
      const pathSegments = url.pathname.split("/").filter(Boolean);
      const lastSegment = pathSegments[pathSegments.length - 1];
      const pathId = lastSegment && lastSegment !== "classes" ? decodeURIComponent(lastSegment) : null;
      let body = {};
      if (!id && !code && !pathId) {
        body = await parseJsonBody(req);
      }
      const targetId = id || pathId || body?.id || code || body?.code || "";
      const targetCode = code || body?.code || "";
      if (!targetId && !targetCode) {
        return sendJson(res, 400, { error: "Thi\u1EBFu ID l\u1EDBp c\u1EA7n x\xF3a" });
      }
      const updatedClasses = await deleteClass(targetId, targetCode || void 0);
      const persistent = isStoragePersistent();
      res.setHeader("X-Storage-Persistent", String(persistent));
      return sendJson(res, 200, { success: true, classes: updatedClasses, persistent });
    }
    return sendJson(res, 405, { error: "Method Not Allowed" });
  } catch (err) {
    console.error("API Error in /api/classes:", err);
    return sendApiError(res, err);
  }
}
export {
  handler as default
};
