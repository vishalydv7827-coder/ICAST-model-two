import { existsSync } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import {
  createApiHandlers,
  resolveDefaultDataDir,
  sendJson,
} from './handlers.mjs';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};

async function tryServeStatic(reqPath, distDir, res) {
  if (!distDir || !existsSync(distDir)) {
    return false;
  }

  const normalized = path.posix.normalize(reqPath).replace(/^\/+/, '');
  const candidate = path.resolve(distDir, normalized || 'index.html');
  const resolvedDist = path.resolve(distDir);

  if (!candidate.startsWith(resolvedDist)) {
    sendJson(res, 403, { ok: false, error: 'Forbidden' });
    return true;
  }

  let targetFile = candidate;
  try {
    const info = await stat(targetFile);
    if (info.isDirectory()) {
      targetFile = path.join(targetFile, 'index.html');
    }
  } catch {
    if (!path.extname(reqPath)) {
      targetFile = path.join(resolvedDist, 'index.html');
    } else {
      return false;
    }
  }

  try {
    const content = await readFile(targetFile);
    const ext = path.extname(targetFile).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Content-Length': content.length,
      'X-Content-Type-Options': 'nosniff',
    });
    res.end(content);
    return true;
  } catch {
    return false;
  }
}

export function createAppServer({
  dataDir = resolveDefaultDataDir(),
  distDir = path.resolve(process.cwd(), 'dist'),
  adminToken = process.env.ADMIN_TOKEN || '',
} = {}) {
  const handlers = createApiHandlers({ dataDir, adminToken });

  return http.createServer(async (req, res) => {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const pathname = url.pathname;
    const method = (req.method || 'GET').toUpperCase();

    if (pathname === '/api/health' && method === 'GET') {
      return handlers.handleHealth(req, res);
    }
    if (pathname === '/api/stats' && method === 'GET') {
      return handlers.handleStats(req, res);
    }
    if (pathname === '/api/contact' && method === 'POST') {
      return handlers.handleContact(req, res);
    }
    if (pathname === '/api/submissions' && method === 'POST') {
      return handlers.handleSubmissions(req, res);
    }
    if (pathname === '/api/admin/records' && method === 'GET') {
      return handlers.handleAdminRecords(req, res);
    }

    if (pathname.startsWith('/api/')) {
      return sendJson(res, 404, {
        ok: false,
        error: `API route not found: ${method} ${pathname}`,
      });
    }

    if (method === 'GET' || method === 'HEAD') {
      const served = await tryServeStatic(pathname, distDir, res);
      if (served) return;
    }

    return sendJson(res, 404, { ok: false, error: 'Not found' });
  });
}
