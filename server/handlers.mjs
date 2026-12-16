import crypto from 'node:crypto';
import path from 'node:path';
import { JsonStore } from './storage.mjs';
import {
  PayloadError,
  readJsonBody,
  validateContactPayload,
  validateSubmissionPayload,
} from './validation.mjs';

export function resolveDefaultDataDir() {
  if (process.env.DATA_DIR) {
    return path.resolve(process.env.DATA_DIR);
  }
  // Vercel serverless filesystem is read-only outside /tmp
  if (process.env.VERCEL) {
    return '/tmp/icast-data';
  }
  return path.resolve(process.cwd(), 'server/data');
}

export function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function generateReference(prefix) {
  const token = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `${prefix}-${token}`;
}

function isAuthorizedAdmin(req, expectedToken) {
  if (!expectedToken) return false;
  const provided = req.headers['x-admin-token'];
  if (typeof provided !== 'string' || !provided) return false;
  const a = Buffer.from(provided);
  const b = Buffer.from(expectedToken);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function createApiHandlers({
  dataDir = resolveDefaultDataDir(),
  adminToken = process.env.ADMIN_TOKEN || '',
} = {}) {
  const store = new JsonStore(dataDir);

  async function withErrorHandling(res, fn) {
    try {
      await fn();
    } catch (err) {
      if (err instanceof PayloadError) {
        return sendJson(res, err.status, {
          ok: false,
          error: err.message,
          field: err.field,
        });
      }
      console.error('[icast-api] Unexpected error:', err);
      return sendJson(res, 500, {
        ok: false,
        error: 'Internal server error',
      });
    }
  }

  function handleHealth(_req, res) {
    return sendJson(res, 200, {
      ok: true,
      service: 'icast-2027-api',
      secretariatEmail: 'ieee.iimtugncsb@gmail.com',
      timestamp: new Date().toISOString(),
    });
  }

  async function handleStats(_req, res) {
    return withErrorHandling(res, async () => {
      const [inquiries, submissions] = await Promise.all([
        store.readAll('inquiries.json'),
        store.readAll('submissions.json'),
      ]);
      return sendJson(res, 200, {
        ok: true,
        totalInquiries: inquiries.length,
        totalSubmissions: submissions.length,
      });
    });
  }

  async function handleContact(req, res) {
    return withErrorHandling(res, async () => {
      const body = await readJsonBody(req);
      const validated = validateContactPayload(body);
      if (!validated.ok) {
        return sendJson(res, 400, {
          ok: false,
          error: validated.error,
          field: validated.field,
        });
      }

      const record = {
        referenceId: generateReference('ICAST-INQ'),
        ...validated.data,
        createdAt: new Date().toISOString(),
      };

      await store.append('inquiries.json', record);

      return sendJson(res, 201, {
        ok: true,
        referenceId: record.referenceId,
        createdAt: record.createdAt,
        message: 'Inquiry saved and queued for the ICAST 2027 Secretariat.',
      });
    });
  }

  async function handleSubmissions(req, res) {
    return withErrorHandling(res, async () => {
      const body = await readJsonBody(req);
      const validated = validateSubmissionPayload(body);
      if (!validated.ok) {
        return sendJson(res, 400, {
          ok: false,
          error: validated.error,
          field: validated.field,
        });
      }

      const record = {
        submissionId: generateReference('ICAST-2027'),
        ...validated.data,
        status: 'REGISTERED',
        createdAt: new Date().toISOString(),
      };

      await store.append('submissions.json', record);

      return sendJson(res, 201, {
        ok: true,
        submissionId: record.submissionId,
        submission: {
          submissionId: record.submissionId,
          authorName: record.authorName,
          paperTitle: record.paperTitle,
          track: record.track,
          portal: record.portal,
          status: record.status,
          createdAt: record.createdAt,
        },
      });
    });
  }

  async function handleAdminRecords(req, res) {
    return withErrorHandling(res, async () => {
      if (!isAuthorizedAdmin(req, adminToken)) {
        return sendJson(res, 401, {
          ok: false,
          error: 'Valid x-admin-token header required.',
        });
      }

      const [inquiries, submissions] = await Promise.all([
        store.readAll('inquiries.json'),
        store.readAll('submissions.json'),
      ]);

      return sendJson(res, 200, {
        ok: true,
        inquiries,
        submissions,
      });
    });
  }

  return {
    handleHealth,
    handleStats,
    handleContact,
    handleSubmissions,
    handleAdminRecords,
  };
}
