import express from 'express';
import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { serverStore } from './store';
import { ViolationLog, ClassRoom, ExamConfig, StudentAnswers } from '../src/types/exam';
import {
  signTeacherToken,
  getTeacherAuth,
  sanitizePublicConfig,
  sanitizePublicClasses
} from '../api_src/_auth';

const app = express();
const server = http.createServer(app);

const io = new SocketIOServer(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

function requireTeacher(req: express.Request, res: express.Response, next: express.NextFunction) {
  const auth = getTeacherAuth(req);
  if (!auth) {
    return res.status(401).json({ error: 'Chưa đăng nhập hoặc phiên giáo viên đã hết hạn.' });
  }
  next();
}

function requireAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const auth = getTeacherAuth(req);
  if (!auth) {
    return res.status(401).json({ error: 'Chưa đăng nhập hoặc phiên giáo viên đã hết hạn.' });
  }
  if (auth.role !== 'admin') {
    return res.status(403).json({ error: 'Chỉ Quản trị viên (Admin) mới có quyền thực hiện thao tác này.' });
  }
  next();
}

// ---------------- REST API ----------------

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    active_students_count: serverStore.activeStudents.size,
    total_submissions: serverStore.submissions.length,
    timestamp: new Date().toISOString()
  });
});

// Question Bank (Teacher auth required)
app.get('/api/bank', requireTeacher, (_req, res) => {
  res.json(serverStore.bank);
});

app.post('/api/bank', requireTeacher, (req, res) => {
  if (!Array.isArray(req.body)) {
    return res.status(400).json({ error: 'Data must be an array of questions' });
  }
  const prevBank = serverStore.bank;
  serverStore.bank = req.body;
  try {
    serverStore.persistOrThrow();
    return res.json({ success: true, count: serverStore.bank.length });
  } catch (err) {
    serverStore.bank = prevBank;
    console.error('Failed to persist bank:', err);
    return res.status(503).json({ error: 'Không thể lưu ngân hàng câu hỏi.', code: 'STORAGE_DOWN' });
  }
});

// Exam Config
app.get('/api/config', (req, res) => {
  const auth = getTeacherAuth(req);
  if (auth) {
    return res.json(serverStore.config);
  }
  return res.json(sanitizePublicConfig(serverStore.config));
});

app.post('/api/config', requireTeacher, (req, res) => {
  if (!req.body || !req.body.title) {
    return res.status(400).json({ error: 'Invalid config payload' });
  }
  const prevConfig = serverStore.config;
  const mergedConfig: ExamConfig = {
    ...req.body,
    teacher_password:
      req.body.teacher_password !== undefined ? req.body.teacher_password : prevConfig.teacher_password,
    access_pin: req.body.access_pin !== undefined ? req.body.access_pin : prevConfig.access_pin,
    pdf_answer_key:
      req.body.pdf_answer_key !== undefined ? req.body.pdf_answer_key : prevConfig.pdf_answer_key
  };

  serverStore.config = mergedConfig;
  try {
    serverStore.persistOrThrow();
    return res.json({ success: true, config: serverStore.config });
  } catch (err) {
    serverStore.config = prevConfig;
    console.error('Failed to persist config:', err);
    return res.status(503).json({ error: 'Không thể lưu cấu hình bài thi.', code: 'STORAGE_DOWN' });
  }
});

// Teacher Auth (Multi-Account & Legacy Support)
app.post('/api/auth/teacher', (req, res) => {
  const { username, password } = req.body;
  const cleanPass = (password || '').trim();
  const cleanUser = (username || '').trim().toLowerCase();

  if (!cleanPass) {
    return res.status(400).json({ success: false, error: 'Vui lòng nhập mật khẩu quản trị!' });
  }

  // If no username provided (legacy mode), check password only
  if (!cleanUser) {
    const match =
      serverStore.teachers.find((t) => (t.password || '').trim() === cleanPass) ||
      (cleanPass === (serverStore.config.teacher_password || 'admin2026').trim() ? serverStore.teachers[0] : null);
    if (match) {
      const { password: _, ...safeTeacher } = match;
      const token = signTeacherToken({ id: safeTeacher.id, role: safeTeacher.role });
      return res.json({ success: true, teacher: safeTeacher, token });
    }
    return res.status(401).json({ success: false, error: 'Mật khẩu giáo viên không chính xác!' });
  }

  // Match username & password
  const found = serverStore.teachers.find(
    (t) => t.username.toLowerCase() === cleanUser && (t.password || '').trim() === cleanPass
  );

  if (found) {
    const { password: _, ...safeTeacher } = found;
    const token = signTeacherToken({ id: safeTeacher.id, role: safeTeacher.role });
    return res.json({ success: true, teacher: safeTeacher, token });
  }

  // Fallback check for admin account
  if (cleanUser === 'admin' && cleanPass === (serverStore.config.teacher_password || 'admin2026').trim()) {
    const adminTeacher = serverStore.teachers[0] || {
      id: 'tc_admin',
      username: 'admin',
      fullName: 'Quản Trị Viên (Admin Trường)',
      role: 'admin' as const,
      subject: 'Tất cả'
    };
    const { password: _, ...safeTeacher } = adminTeacher as any;
    const token = signTeacherToken({
      id: safeTeacher.id || 'tc_admin',
      role: safeTeacher.role === 'admin' ? 'admin' : 'teacher'
    });
    return res.json({ success: true, teacher: safeTeacher, token });
  }

  return res.status(401).json({ success: false, error: 'Tên đăng nhập hoặc mật khẩu không chính xác! Vui lòng kiểm tra lại.' });
});

// Teachers Management APIs
app.get('/api/teachers', requireTeacher, (_req, res) => {
  const list = serverStore.teachers.map(({ password: _, ...safe }) => safe);
  res.json(list);
});

app.post('/api/teachers', requireAdmin, (req, res) => {
  const { username, password, fullName, role, subject, assignedClasses } = req.body;
  if (!username || !password || !fullName) {
    return res.status(400).json({ error: 'Vui lòng điền đủ Tên đăng nhập, Mật khẩu và Họ tên' });
  }

  const prevTeachers = [...serverStore.teachers];
  const existingIdx = serverStore.teachers.findIndex(
    (t) => t.username.toLowerCase() === username.trim().toLowerCase()
  );
  const teacherAccount = {
    id: existingIdx >= 0 ? serverStore.teachers[existingIdx].id : `tc_${Date.now()}`,
    username: username.trim(),
    password: password.trim(),
    fullName: fullName.trim(),
    role: role === 'admin' ? ('admin' as const) : ('teacher' as const),
    subject: subject || 'Tin học',
    assignedClasses: assignedClasses || []
  };

  if (existingIdx >= 0) {
    serverStore.teachers[existingIdx] = teacherAccount;
  } else {
    serverStore.teachers.push(teacherAccount);
  }

  try {
    serverStore.persistOrThrow();
    const { password: _, ...safe } = teacherAccount;
    return res.json({ success: true, teacher: safe });
  } catch (err) {
    serverStore.teachers = prevTeachers;
    console.error('Failed to persist teachers:', err);
    return res.status(503).json({ error: 'Không thể lưu tài khoản giáo viên.', code: 'STORAGE_DOWN' });
  }
});

app.delete('/api/teachers', requireAdmin, (req, res) => {
  const id = String(req.query.id || req.body?.id || '').trim();
  if (!id) {
    return res.status(400).json({ error: 'Thiếu ID giáo viên cần xóa' });
  }
  if (id === 'tc_admin' || id === serverStore.teachers[0]?.id) {
    return res.status(400).json({ error: 'Không thể xóa tài khoản Quản trị viên mặc định!' });
  }
  const prevTeachers = serverStore.teachers;
  serverStore.teachers = serverStore.teachers.filter((t) => t.id !== id);
  try {
    serverStore.persistOrThrow();
    return res.json({ success: true });
  } catch (err) {
    serverStore.teachers = prevTeachers;
    console.error('Failed to delete teacher:', err);
    return res.status(503).json({ error: 'Không thể xóa tài khoản giáo viên.', code: 'STORAGE_DOWN' });
  }
});

app.delete('/api/teachers/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  if (id === 'tc_admin' || id === serverStore.teachers[0]?.id) {
    return res.status(400).json({ error: 'Không thể xóa tài khoản Quản trị viên mặc định!' });
  }
  const prevTeachers = serverStore.teachers;
  serverStore.teachers = serverStore.teachers.filter((t) => t.id !== id);
  try {
    serverStore.persistOrThrow();
    return res.json({ success: true });
  } catch (err) {
    serverStore.teachers = prevTeachers;
    console.error('Failed to delete teacher:', err);
    return res.status(503).json({ error: 'Không thể xóa tài khoản giáo viên.', code: 'STORAGE_DOWN' });
  }
});

// ---------------- Class Rooms Management APIs ----------------
app.get('/api/classes', (req, res) => {
  res.setHeader('X-Storage-Persistent', 'true');
  res.setHeader('Cache-Control', 'no-store');
  const auth = getTeacherAuth(req);
  if (auth) {
    return res.json(serverStore.classes);
  }
  return res.json(sanitizePublicClasses(serverStore.classes));
});

app.post('/api/classes', requireTeacher, (req, res) => {
  res.setHeader('X-Storage-Persistent', 'true');
  res.setHeader('Cache-Control', 'no-store');
  const { id, code, name, grade, subject, teacherName, pinCode, examTitle, examConfig, isActive, description } = req.body;
  if (!code || !name) {
    return res.status(400).json({ error: 'Mã lớp và Tên lớp là bắt buộc!' });
  }

  const prevClasses = [...serverStore.classes];
  const normalizedCode = code.trim().toUpperCase();
  const existingIdx = serverStore.classes.findIndex(
    (c) => (id && c.id === id) || c.code.trim().toUpperCase() === normalizedCode
  );
  const existing = existingIdx >= 0 ? serverStore.classes[existingIdx] : undefined;

  // Preserve secret fields if undefined in body (A6)
  const resolvedPinCode =
    pinCode !== undefined
      ? String(pinCode).trim()
      : (existing ? existing.pinCode : '2026');

  const existingExamCfg = existing?.examConfig || {};
  const resolvedExamConfig =
    examConfig !== undefined && examConfig && typeof examConfig === 'object'
      ? {
          ...examConfig,
          ...(examConfig.pdf_answer_key === undefined && existingExamCfg.pdf_answer_key !== undefined
            ? { pdf_answer_key: existingExamCfg.pdf_answer_key }
            : {}),
          ...(examConfig.teacher_password === undefined && existingExamCfg.teacher_password !== undefined
            ? { teacher_password: existingExamCfg.teacher_password }
            : {}),
          ...(examConfig.access_pin === undefined && existingExamCfg.access_pin !== undefined
            ? { access_pin: existingExamCfg.access_pin }
            : {})
        }
      : existingExamCfg;

  const classItem: ClassRoom = {
    id: id || existing?.id || `cls_${Date.now()}`,
    code: normalizedCode,
    name: name.trim(),
    grade: grade || existing?.grade || 'Lớp 7',
    subject: subject || existing?.subject || 'Tin học',
    teacherName: teacherName || existing?.teacherName || 'Giáo viên bộ môn',
    pinCode: resolvedPinCode,
    examTitle: examTitle?.trim() || existing?.examTitle || `Kiểm tra ${subject || 'Bộ môn'} - ${normalizedCode}`,
    examConfig: resolvedExamConfig,
    isActive: isActive !== undefined ? Boolean(isActive) : (existing?.isActive ?? true),
    description: description !== undefined ? description : (existing?.description || ''),
    createdAt: existing ? existing.createdAt : new Date().toISOString()
  };

  if (existingIdx >= 0) {
    serverStore.classes[existingIdx] = classItem;
  } else {
    serverStore.classes.push(classItem);
  }

  try {
    serverStore.persistOrThrow();
    return res.json({ success: true, classItem, classes: serverStore.classes, persistent: true });
  } catch (err) {
    serverStore.classes = prevClasses;
    console.error('Failed to persist classes:', err);
    return res.status(503).json({ error: 'Không thể lưu danh sách lớp học.', code: 'STORAGE_DOWN' });
  }
});

app.delete('/api/classes', requireTeacher, (req, res) => {
  res.setHeader('X-Storage-Persistent', 'true');
  res.setHeader('Cache-Control', 'no-store');
  const targetId = String(req.query.id || '').trim();
  const targetCode = String(req.query.code || '').trim().toUpperCase();
  const targetUpper = targetId.toUpperCase();
  if (!targetId && !targetCode) {
    return res.status(400).json({ error: 'Thiếu ID lớp cần xóa' });
  }
  const prevClasses = serverStore.classes;
  serverStore.classes = serverStore.classes.filter((c) => {
    const cId = (c.id || '').trim();
    const cCodeUpper = (c.code || '').trim().toUpperCase();
    if (targetId && (cId === targetId || cCodeUpper === targetUpper)) return false;
    if (targetCode && cCodeUpper === targetCode) return false;
    return true;
  });
  try {
    serverStore.persistOrThrow();
    return res.json({ success: true, classes: serverStore.classes, persistent: true });
  } catch (err) {
    serverStore.classes = prevClasses;
    console.error('Failed to delete class:', err);
    return res.status(503).json({ error: 'Không thể xóa lớp học.', code: 'STORAGE_DOWN' });
  }
});

app.delete('/api/classes/:id', requireTeacher, (req, res) => {
  res.setHeader('X-Storage-Persistent', 'true');
  res.setHeader('Cache-Control', 'no-store');
  const id = String(req.params.id || '').trim();
  const code = String(req.query.code || '').trim().toUpperCase();
  const idUpper = id.toUpperCase();
  const prevClasses = serverStore.classes;
  serverStore.classes = serverStore.classes.filter((c) => {
    const cId = (c.id || '').trim();
    const cCodeUpper = (c.code || '').trim().toUpperCase();
    if (id && (cId === id || cCodeUpper === idUpper)) return false;
    if (code && cCodeUpper === code) return false;
    return true;
  });
  try {
    serverStore.persistOrThrow();
    return res.json({ success: true, classes: serverStore.classes, persistent: true });
  } catch (err) {
    serverStore.classes = prevClasses;
    console.error('Failed to delete class:', err);
    return res.status(503).json({ error: 'Không thể xóa lớp học.', code: 'STORAGE_DOWN' });
  }
});

// Start Student Exam
app.post('/api/exam/start', (req, res) => {
  const { student_name, student_class, pin, forceNew } = req.body;

  if (!student_name?.trim() || !student_class?.trim()) {
    return res.status(400).json({ error: 'Vui lòng cung cấp Họ tên và Mã lớp học' });
  }

  const normClass = student_class.trim().toUpperCase();
  const matchedClass = serverStore.classes.find(
    (c) => c.code.trim().toUpperCase() === normClass
  );

  // If classes are configured, enforce exact class verification
  if (serverStore.classes.length > 0) {
    if (!matchedClass) {
      return res.status(404).json({
        error: `Mã lớp "${student_class}" không tồn tại trên hệ thống! Vui lòng nhập đúng mã lớp đã được giáo viên tạo (VD: 7A1, 7A2, 10A1...).`
      });
    }

    if (!matchedClass.isActive) {
      return res.status(403).json({
        error: `Phòng thi của lớp ${matchedClass.code} (${matchedClass.name}) hiện đang ĐÓNG. Vui lòng liên hệ giáo viên để mở phòng thi!`
      });
    }

    const cleanPin = (pin || '').trim();
    if (matchedClass.pinCode && cleanPin !== matchedClass.pinCode.trim()) {
      return res.status(403).json({
        error: `Mã PIN bài thi cho lớp ${matchedClass.code} không chính xác! Vui lòng hỏi giáo viên bộ môn.`
      });
    }
  } else if (serverStore.config.access_pin && pin?.trim() !== serverStore.config.access_pin.trim()) {
    return res.status(403).json({ error: 'Mã PIN phòng thi không hợp lệ!' });
  }

  const examSession = serverStore.getOrCreateStudentExam(student_name.trim(), normClass, matchedClass, Boolean(forceNew));

  // Notify teacher of new student joined
  io.to('teacher_room').emit('student:new_session', {
    attemptId: examSession.attemptId,
    studentName: student_name.trim(),
    studentClass: normClass,
    assignedCode: examSession.assignedCode,
    startTime: examSession.startTime,
    durationSeconds: examSession.durationSeconds
  });

  res.json({
    ...examSession,
    classInfo: matchedClass
      ? {
          code: matchedClass.code,
          name: matchedClass.name,
          subject: matchedClass.subject,
          examTitle: matchedClass.examTitle
        }
      : undefined
  });
});

// Submit Exam (Server-graded, idempotent, atomic write, 503 on storage error)
app.post('/api/exam/submit', (req, res) => {
  const {
    attempt_id,
    student_name,
    student_class,
    assigned_code,
    answers,
    status,
    violations_log,
    question_ids
  } = req.body;

  const attemptId = typeof attempt_id === 'string' ? attempt_id.trim() : '';
  if (!attemptId) {
    return res.status(400).json({ error: 'Thiếu attempt_id' });
  }

  const safeAnswers: StudentAnswers =
    answers && typeof answers === 'object' && !Array.isArray(answers) ? answers : {};
  const safeViolations: ViolationLog[] = Array.isArray(violations_log) ? violations_log : [];
  const safeQuestionIds: string[] = Array.isArray(question_ids)
    ? question_ids.map((id: unknown) => String(id)).filter(Boolean)
    : [];

  try {
    const submission = serverStore.submitStudentExam({
      attemptId,
      studentName: student_name || 'Học sinh',
      studentClass: student_class || 'Lớp',
      assignedCode: assigned_code || '101',
      answers: safeAnswers,
      status: status === 'FORCE_SUBMITTED' ? 'FORCE_SUBMITTED' : 'SUBMITTED',
      violationsLog: safeViolations,
      questionIds: safeQuestionIds
    });

    // Notify ONLY teacher_room (A8: never broadcast submission & scores to all clients)
    io.to('teacher_room').emit('student:submitted', {
      submission,
      attemptId
    });

    // Send receipt without score for privacy
    return res.json({
      success: true,
      submission_id: submission.submission_id,
      student_name: submission.student_name,
      student_class: submission.student_class,
      assigned_code: submission.assigned_code,
      submit_time: submission.submit_time,
      status: submission.status
    });
  } catch (err) {
    console.error('Failed to persist student submission:', err);
    return res.status(503).json({
      error: 'Không thể lưu bài làm vào hệ thống lưu trữ. Vui lòng thử nộp lại!',
      code: 'STORAGE_DOWN'
    });
  }
});

// Submissions / Gradebook (All methods require teacher auth)
app.get('/api/submissions', requireTeacher, (_req, res) => {
  res.json(serverStore.submissions);
});

// Save/regrade submission or deduplicate via ?id=deduplicate
app.post('/api/submissions', requireTeacher, (req, res) => {
  if (String(req.query.id || '') === 'deduplicate') {
    try {
      const removed = serverStore.deduplicateSubmissions();
      return res.json({ success: true, removedCount: removed });
    } catch (err) {
      console.error('Failed to deduplicate submissions:', err);
      return res.status(503).json({ error: 'Không thể dọn trùng bài nộp.', code: 'STORAGE_DOWN' });
    }
  }

  const record = req.body;
  if (!record || (!record.submission_id && !record.attempt_id)) {
    return res.status(400).json({ error: 'Bản ghi bài nộp không hợp lệ' });
  }

  const prevSubmissions = [...serverStore.submissions];
  const existingIdx = serverStore.submissions.findIndex(
    (s) => s.submission_id === record.submission_id || (record.attempt_id && s.attempt_id === record.attempt_id)
  );

  if (existingIdx >= 0) {
    serverStore.submissions[existingIdx] = { ...serverStore.submissions[existingIdx], ...record };
  } else {
    serverStore.submissions = [record, ...serverStore.submissions];
  }

  try {
    serverStore.persistOrThrow();
  } catch (err) {
    serverStore.submissions = prevSubmissions;
    console.error('Failed to persist submission update:', err);
    return res.status(503).json({ error: 'Không thể lưu bản ghi bài nộp.', code: 'STORAGE_DOWN' });
  }

  io.to('teacher_room').emit('student:submitted', {
    submission: record,
    attemptId: record.attempt_id || record.submission_id
  });

  res.json({ success: true, submission: record });
});

// Deduplicate submissions
app.post('/api/submissions/deduplicate', requireTeacher, (_req, res) => {
  try {
    const removed = serverStore.deduplicateSubmissions();
    res.json({ success: true, removedCount: removed });
  } catch (err) {
    console.error('Failed to deduplicate submissions:', err);
    res.status(503).json({ error: 'Không thể dọn trùng bài nộp.', code: 'STORAGE_DOWN' });
  }
});

// Delete individual submission by ID
app.delete('/api/submissions/:id', requireTeacher, (req, res) => {
  const id = String(req.params.id || '');
  try {
    const deleted = serverStore.deleteSubmission(id);
    if (deleted) {
      io.to('teacher_room').emit('submission:deleted', { submissionId: id });
      return res.json({ success: true, message: `Đã xóa bài nộp ${id}` });
    }
    return res.status(404).json({ error: 'Không tìm thấy bài nộp cần xóa' });
  } catch (err) {
    console.error('Failed to delete submission:', err);
    return res.status(503).json({ error: 'Không thể xóa bài nộp.', code: 'STORAGE_DOWN' });
  }
});

// Clear all submissions (or delete single via ?id=)
app.delete('/api/submissions', requireTeacher, (req, res) => {
  const targetId = String(req.query.id || '').trim();
  if (targetId) {
    try {
      const deleted = serverStore.deleteSubmission(targetId);
      if (deleted) {
        io.to('teacher_room').emit('submission:deleted', { submissionId: targetId });
      }
      return res.json({ success: true, message: `Đã xóa bài nộp ${targetId}` });
    } catch (err) {
      console.error('Failed to delete submission:', err);
      return res.status(503).json({ error: 'Không thể xóa bài nộp.', code: 'STORAGE_DOWN' });
    }
  }

  const prevSubmissions = serverStore.submissions;
  serverStore.submissions = [];
  try {
    serverStore.persistOrThrow();
    io.to('teacher_room').emit('submissions:cleared');
    return res.json({ success: true });
  } catch (err) {
    serverStore.submissions = prevSubmissions;
    console.error('Failed to clear submissions:', err);
    return res.status(503).json({ error: 'Không thể xóa danh sách bài nộp.', code: 'STORAGE_DOWN' });
  }
});

// Active Students
app.get('/api/active-students', (_req, res) => {
  const list = Array.from(serverStore.activeStudents.values()).map(
    ({ pickedOriginalQuestions, ...rest }) => rest
  );
  res.json(list);
});

// ---------------- SOCKET.IO REALTIME PROCTORING ----------------

io.on('connection', (socket) => {
  // Student registers socket with their attemptId
  socket.on('student:register', ({ attemptId, studentName, studentClass, assignedCode }) => {
    socket.join(`student_${attemptId}`);
    let student = serverStore.activeStudents.get(attemptId);
    if (!student && studentName && studentClass) {
      student = {
        attemptId,
        studentName,
        studentClass,
        assignedCode: assignedCode || '101',
        seed: 2026,
        startTime: new Date().toISOString(),
        durationSeconds: (serverStore.config.duration_minutes || 45) * 60,
        remainingSeconds: (serverStore.config.duration_minutes || 45) * 60,
        currentQuestionIndex: 0,
        answeredCount: 0,
        totalQuestions: serverStore.config.total_questions_to_pick || 20,
        violationCount: 0,
        violationsLog: [],
        status: 'IN_PROGRESS',
        lastPing: Date.now(),
        pickedOriginalQuestions: []
      };
      serverStore.activeStudents.set(attemptId, student);
    }
    if (student) {
      student.socketId = socket.id;
      student.status = 'IN_PROGRESS';
      student.lastPing = Date.now();
    }

    // Broadcast updated active list to teacher
    io.to('teacher_room').emit('student:status_change', {
      attemptId,
      socketId: socket.id,
      studentName,
      studentClass,
      assignedCode,
      status: 'IN_PROGRESS'
    });
  });

  // Student reports progress
  socket.on('student:progress', ({ attemptId, currentQuestionIndex, answeredCount, remainingSeconds }) => {
    const student = serverStore.activeStudents.get(attemptId);
    if (student) {
      student.currentQuestionIndex = currentQuestionIndex;
      student.answeredCount = answeredCount;
      student.remainingSeconds = remainingSeconds;
      student.lastPing = Date.now();

      io.to('teacher_room').emit('student:progress_update', {
        attemptId,
        currentQuestionIndex,
        answeredCount,
        remainingSeconds
      });
    }
  });

  // Student reports violation
  socket.on('student:violation', ({ attemptId, violation }: { attemptId: string; violation: ViolationLog }) => {
    const student = serverStore.activeStudents.get(attemptId);
    if (student) {
      student.violationCount += 1;
      student.violationsLog.push(violation);
      student.lastPing = Date.now();

      // Trigger high priority alarm on teacher dashboard
      io.to('teacher_room').emit('alert:violation', {
        attemptId,
        studentName: student.studentName,
        studentClass: student.studentClass,
        assignedCode: student.assignedCode,
        violationCount: student.violationCount,
        violation
      });
    }
  });

  // Teacher joins monitoring room
  socket.on('teacher:join', () => {
    socket.join('teacher_room');
    // Send full current active students snapshot
    const list = Array.from(serverStore.activeStudents.values()).map(
      ({ pickedOriginalQuestions, ...rest }) => rest
    );
    socket.emit('active_students_sync', list);
  });

  // Teacher sends private message / warning to student screen
  socket.on('teacher:send_message', ({ attemptId, message }: { attemptId: string; message: string }) => {
    io.to(`student_${attemptId}`).emit('teacher:message_received', { message });
  });

  // Teacher broadcasts announcement to ALL students
  socket.on('teacher:broadcast_all', ({ message }: { message: string }) => {
    io.emit('teacher:broadcast_received', { message, timestamp: new Date().toISOString() });
  });

  // Teacher adds time to student exam
  socket.on('teacher:add_time', ({ attemptId, extraMinutes }: { attemptId: string; extraMinutes: number }) => {
    const student = serverStore.activeStudents.get(attemptId);
    if (student) {
      student.durationSeconds += extraMinutes * 60;
      student.remainingSeconds += extraMinutes * 60;
    }
    io.to(`student_${attemptId}`).emit('teacher:time_added', { extraSeconds: extraMinutes * 60 });
    io.to('teacher_room').emit('student:progress_update', {
      attemptId,
      remainingSeconds: student?.remainingSeconds
    });
  });

  // Teacher force terminates student exam remotely
  socket.on('teacher:terminate_student', ({ attemptId, reason }: { attemptId: string; reason: string }) => {
    const student = serverStore.activeStudents.get(attemptId);
    if (student) {
      student.status = 'FORCE_SUBMITTED';
    }
    io.to(`student_${attemptId}`).emit('teacher:force_terminate', { reason });
  });

  socket.on('disconnect', () => {
    for (const [_attemptId, student] of serverStore.activeStudents.entries()) {
      if (student.socketId === socket.id && student.status === 'IN_PROGRESS') {
        student.status = 'DISCONNECTED';
        io.to('teacher_room').emit('student:status_change', {
          attemptId: student.attemptId,
          status: 'DISCONNECTED'
        });
        break;
      }
    }
  });
});

// Static files (Production)
const distPath = path.resolve(process.cwd(), 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  // Fallback to index.html for SPA routes (Express 5 compatible)
  app.use((_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

server.listen(PORT, () => {
  console.log(`🚀 AntiCheat Exam Server running at http://localhost:${PORT}`);
  console.log(`📡 WebSocket Proctoring active on port ${PORT}`);
});
