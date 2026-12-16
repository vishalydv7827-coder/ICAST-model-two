import { createApiHandlers, sendJson } from '../server/handlers.mjs';

const handlers = createApiHandlers();

export default function handler(req, res) {
  if ((req.method || '').toUpperCase() !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  }
  return handlers.handleSubmissions(req, res);
}
