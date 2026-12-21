import type { IncomingMessage, ServerResponse } from 'http';
import {
  getSubmissions,
  clearSubmissions,
  upsertSubmission,
  deleteSubmission,
  deduplicateSubmissions,
  parseJsonBody,
  sendJson,
  sendApiError,
  handleCors
} from './_storage';
import { getTeacherAuth } from './_auth';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  try {
    if (handleCors(req, res)) return;

    const auth = getTeacherAuth(req);
    if (!auth) {
      return sendJson(res, 401, { error: 'Chưa đăng nhập hoặc phiên giáo viên đã hết hạn.' });
    }

    const method = (req.method || 'GET').toUpperCase();
    const url = new URL(req.url || '', `http://${req.headers.host || 'localhost'}`);
    const queryId = url.searchParams.get('id');
    const pathSegments = url.pathname.split('/').filter(Boolean);
    const lastSegment = pathSegments[pathSegments.length - 1];
    const pathId = lastSegment && lastSegment !== 'submissions' ? decodeURIComponent(lastSegment) : null;

    if (method === 'GET') {
      const list = await getSubmissions();
      return sendJson(res, 200, list);
    }

    if (method === 'DELETE') {
      let body: any = {};
      if (!queryId && !pathId) {
        body = await parseJsonBody(req);
      }
      const targetId = queryId || pathId || body?.id;

      if (targetId) {
        await deleteSubmission(targetId);
        return sendJson(res, 200, { success: true, message: `Submission ${targetId} deleted` });
      }
      await clearSubmissions();
      return sendJson(res, 200, { success: true, message: 'All submissions cleared' });
    }

    if (method === 'POST') {
      // A7: Vercel rewrites /api/submissions/deduplicate -> /api/submissions?id=deduplicate
      if (queryId === 'deduplicate' || pathId === 'deduplicate') {
        const removedCount = await deduplicateSubmissions();
        return sendJson(res, 200, { success: true, removedCount });
      }

      const body = await parseJsonBody(req);
      if (body && body.submission_id) {
        await upsertSubmission(body);
        return sendJson(res, 200, { success: true, submission: body });
      }
      return sendJson(res, 400, { error: 'Invalid submission record' });
    }

    return sendJson(res, 405, { error: 'Method Not Allowed' });
  } catch (err: unknown) {
    console.error('API Error in /api/submissions:', err);
    return sendApiError(res, err);
  }
}
