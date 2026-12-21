import type { IncomingMessage, ServerResponse } from 'http';
import { getQuestionBank, saveQuestionBank, parseJsonBody, sendJson, sendApiError, handleCors } from './_storage';
import { getTeacherAuth } from './_auth';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  try {
    if (handleCors(req, res)) return;

    const auth = getTeacherAuth(req);
    if (!auth) {
      return sendJson(res, 401, { error: 'Chưa đăng nhập hoặc phiên giáo viên đã hết hạn.' });
    }

    const method = (req.method || 'GET').toUpperCase();

    if (method === 'GET') {
      const bank = await getQuestionBank();
      return sendJson(res, 200, bank);
    }

    if (method === 'POST') {
      const body = await parseJsonBody(req);
      if (Array.isArray(body)) {
        await saveQuestionBank(body);
        return sendJson(res, 200, { success: true, count: body.length });
      }
      return sendJson(res, 400, { error: 'Data must be an array of questions' });
    }

    return sendJson(res, 405, { error: 'Method Not Allowed' });
  } catch (err: unknown) {
    console.error('API Error in /api/bank:', err);
    return sendApiError(res, err);
  }
}
