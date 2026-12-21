import type { IncomingMessage, ServerResponse } from 'http';
import { checkRedisHealth, getSubmissions, handleCors, sendJson } from './_storage';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  try {
    if (handleCors(req, res)) return;
    const health = await checkRedisHealth();
    let totalSubmissions = 0;
    if (health.connected) {
      try {
        const submissions = await getSubmissions();
        totalSubmissions = submissions.length;
      } catch {
        totalSubmissions = 0;
      }
    }

    res.setHeader('X-Storage-Persistent', String(health.connected));
    return sendJson(res, 200, {
      status: 'ok',
      platform: 'Vercel Serverless',
      redis_env_present: health.envPresent,
      redis_connected: health.connected,
      redis_error: health.error,
      redis_latency_ms: health.latencyMs,
      total_submissions: totalSubmissions,
      timestamp: new Date().toISOString()
    });
  } catch (err: any) {
    res.setHeader('X-Storage-Persistent', 'false');
    return sendJson(res, 200, {
      status: 'fallback',
      platform: 'Vercel Serverless',
      redis_env_present: false,
      redis_connected: false,
      redis_error: err?.message || 'Health check failed',
      redis_latency_ms: 0,
      total_submissions: 0,
      timestamp: new Date().toISOString()
    });
  }
}
