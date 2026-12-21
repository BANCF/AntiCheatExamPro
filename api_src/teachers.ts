import type { IncomingMessage, ServerResponse } from 'http';
import {
  getTeachers,
  getTeachersStrict,
  saveTeacher,
  deleteTeacher,
  parseJsonBody,
  sendJson,
  sendApiError,
  handleCors
} from './_storage';
import { getTeacherAuth } from './_auth';
import type { TeacherAccount } from '../src/types/exam';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  try {
    if (handleCors(req, res)) return;

    const auth = getTeacherAuth(req);
    if (!auth) {
      return sendJson(res, 401, { error: 'Chưa đăng nhập hoặc phiên giáo viên đã hết hạn.' });
    }

    const method = (req.method || 'GET').toUpperCase();

    if (method === 'GET') {
      const teachers = await getTeachers();
      const safeList = teachers.map(({ password: _, ...rest }) => rest);
      return sendJson(res, 200, safeList);
    }

    if (method === 'POST') {
      if (auth.role !== 'admin') {
        return sendJson(res, 403, { error: 'Chỉ Quản trị viên (Admin) mới có quyền quản lý tài khoản giáo viên.' });
      }

      const body = await parseJsonBody(req);
      const { id, username, password, fullName, role, subject, assignedClasses } = body;

      if (!username || !password || !fullName) {
        return sendJson(res, 400, { error: 'Vui lòng điền đủ Tên đăng nhập, Mật khẩu và Họ tên' });
      }

      const teacherAccount: TeacherAccount = {
        id: id || `tc_${Date.now()}`,
        username: username.trim(),
        password: password.trim(),
        fullName: fullName.trim(),
        role: role === 'admin' ? 'admin' : 'teacher',
        subject: subject || 'Tin học',
        assignedClasses: assignedClasses || []
      };

      const saved = await saveTeacher(teacherAccount);
      const { password: _, ...safe } = saved;
      return sendJson(res, 200, { success: true, teacher: safe });
    }

    if (method === 'DELETE') {
      if (auth.role !== 'admin') {
        return sendJson(res, 403, { error: 'Chỉ Quản trị viên (Admin) mới có quyền xóa tài khoản giáo viên.' });
      }

      const url = new URL(req.url || '', `http://${req.headers.host || 'localhost'}`);
      const id = url.searchParams.get('id');
      const pathSegments = url.pathname.split('/').filter(Boolean);
      const lastSegment = pathSegments[pathSegments.length - 1];
      const pathId = lastSegment && lastSegment !== 'teachers' ? decodeURIComponent(lastSegment) : null;

      let body: any = {};
      if (!id && !pathId) {
        body = await parseJsonBody(req);
      }
      const targetId = id || pathId || body?.id;

      if (!targetId) {
        return sendJson(res, 400, { error: 'Thiếu ID giáo viên cần xóa' });
      }

      const currentTeachers = await getTeachersStrict();
      if (targetId === 'tc_admin' || targetId === currentTeachers[0]?.id) {
        return sendJson(res, 400, { error: 'Không thể xóa tài khoản Quản trị viên mặc định!' });
      }

      await deleteTeacher(targetId);
      return sendJson(res, 200, { success: true });
    }

    return sendJson(res, 405, { error: 'Method Not Allowed' });
  } catch (err: unknown) {
    console.error('API Error in /api/teachers:', err);
    return sendApiError(res, err);
  }
}
