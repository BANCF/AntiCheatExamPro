import type { IncomingMessage, ServerResponse } from 'http';
import {
  getClasses,
  getClassesStrict,
  saveClass,
  deleteClass,
  isStoragePersistent,
  parseJsonBody,
  sendJson,
  sendApiError,
  handleCors
} from './_storage';
import { getTeacherAuth, sanitizePublicClasses } from './_auth';
import type { ClassRoom } from '../src/types/exam';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  try {
    if (handleCors(req, res)) return;

    const method = (req.method || 'GET').toUpperCase();

    if (method === 'GET') {
      const classes = await getClasses();
      const persistent = isStoragePersistent();
      res.setHeader('X-Storage-Persistent', String(persistent));
      const auth = getTeacherAuth(req);
      if (auth) {
        return sendJson(res, 200, classes);
      }
      return sendJson(res, 200, sanitizePublicClasses(classes));
    }

    if (method === 'POST') {
      const auth = getTeacherAuth(req);
      if (!auth) {
        return sendJson(res, 401, { error: 'Chưa đăng nhập hoặc phiên giáo viên đã hết hạn.' });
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
        return sendJson(res, 400, { error: 'Mã lớp và Tên lớp là bắt buộc!' });
      }

      // Strict read before write (A2) so we never overwrite real classes with defaults
      const classes = await getClassesStrict();
      const normalizedCode = code.trim().toUpperCase();
      const existing = classes.find(
        (c) => (id && c.id === id) || c.code.trim().toUpperCase() === normalizedCode
      );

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
        grade: grade || existing?.grade || 'Lớp 6',
        subject: subject || existing?.subject || 'Tin học',
        teacherName: teacherName || existing?.teacherName || 'Giáo viên bộ môn',
        pinCode: resolvedPinCode,
        examTitle: examTitle?.trim() || existing?.examTitle || `Kiểm tra ${subject || 'Bộ môn'} - ${normalizedCode}`,
        examConfig: resolvedExamConfig,
        isActive: isActive !== undefined ? Boolean(isActive) : (existing?.isActive ?? true),
        description: description !== undefined ? description : (existing?.description || ''),
        createdAt: existing ? existing.createdAt : (createdAt || new Date().toISOString())
      };

      const updatedClasses = await saveClass(classItem);
      const persistent = isStoragePersistent();
      res.setHeader('X-Storage-Persistent', String(persistent));
      return sendJson(res, 200, { success: true, classItem, classes: updatedClasses, persistent });
    }

    if (method === 'DELETE') {
      const auth = getTeacherAuth(req);
      if (!auth) {
        return sendJson(res, 401, { error: 'Chưa đăng nhập hoặc phiên giáo viên đã hết hạn.' });
      }

      // Delete id/code passed in query, path, or (only if absent) body
      const url = new URL(req.url || '', `http://${req.headers.host || 'localhost'}`);
      const id = url.searchParams.get('id');
      const code = url.searchParams.get('code');
      const pathSegments = url.pathname.split('/').filter(Boolean);
      const lastSegment = pathSegments[pathSegments.length - 1];
      const pathId = lastSegment && lastSegment !== 'classes' ? decodeURIComponent(lastSegment) : null;

      let body: any = {};
      if (!id && !code && !pathId) {
        body = await parseJsonBody(req);
      }
      const targetId = id || pathId || body?.id || code || body?.code || '';
      const targetCode = code || body?.code || '';

      if (!targetId && !targetCode) {
        return sendJson(res, 400, { error: 'Thiếu ID lớp cần xóa' });
      }

      const updatedClasses = await deleteClass(targetId, targetCode || undefined);
      const persistent = isStoragePersistent();
      res.setHeader('X-Storage-Persistent', String(persistent));
      return sendJson(res, 200, { success: true, classes: updatedClasses, persistent });
    }

    return sendJson(res, 405, { error: 'Method Not Allowed' });
  } catch (err: unknown) {
    console.error('API Error in /api/classes:', err);
    return sendApiError(res, err);
  }
}
