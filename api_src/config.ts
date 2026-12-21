import type { IncomingMessage, ServerResponse } from 'http';
import {
  getExamConfig,
  getExamConfigStrict,
  saveExamConfig,
  parseJsonBody,
  sendJson,
  sendApiError,
  handleCors
} from './_storage';
import { getTeacherAuth, sanitizePublicConfig } from './_auth';
import type { ExamConfig } from '../src/types/exam';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  try {
    if (handleCors(req, res)) return;

    const method = (req.method || 'GET').toUpperCase();

    if (method === 'GET') {
      const config = await getExamConfig();
      const auth = getTeacherAuth(req);
      if (auth) {
        return sendJson(res, 200, config);
      }
      return sendJson(res, 200, sanitizePublicConfig(config));
    }

    if (method === 'POST') {
      const auth = getTeacherAuth(req);
      if (!auth) {
        return sendJson(res, 401, { error: 'Chưa đăng nhập hoặc phiên giáo viên đã hết hạn.' });
      }

      const body = await parseJsonBody(req);
      if (!body || !body.title) {
        return sendJson(res, 400, { error: 'Invalid config payload' });
      }

      // Strict read before write + preserve secret fields when undefined in body (A2, A6)
      const existing = await getExamConfigStrict();
      const mergedConfig: ExamConfig = {
        ...body,
        teacher_password:
          body.teacher_password !== undefined ? body.teacher_password : existing.teacher_password,
        access_pin: body.access_pin !== undefined ? body.access_pin : existing.access_pin,
        pdf_answer_key:
          body.pdf_answer_key !== undefined ? body.pdf_answer_key : existing.pdf_answer_key
      };

      await saveExamConfig(mergedConfig);
      return sendJson(res, 200, { success: true, config: mergedConfig });
    }

    return sendJson(res, 405, { error: 'Method Not Allowed' });
  } catch (err: unknown) {
    console.error('API Error in /api/config:', err);
    return sendApiError(res, err);
  }
}
