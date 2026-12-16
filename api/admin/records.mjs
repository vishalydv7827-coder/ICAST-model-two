import { createApiHandlers, sendJson } from '../../server/handlers.mjs';

const handlers = createApiHandlers();

export default function handler(req, res) {
  if ((req.method || 'GET').toUpperCase() !== 'GET') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  }
  return handlers.handleAdminRecords(req, res);
}
