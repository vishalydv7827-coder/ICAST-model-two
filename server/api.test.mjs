import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { createAppServer } from './app.mjs';

async function startTestServer() {
  const tempDir = await mkdtemp(path.join(os.tmpdir(), 'icast-api-test-'));
  const server = createAppServer({
    dataDir: tempDir,
    distDir: '',
    adminToken: 'test-secret-token',
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  return {
    baseUrl,
    cleanup: async () => {
      await new Promise((resolve) => server.close(resolve));
      await rm(tempDir, { recursive: true, force: true });
    },
  };
}

test('GET /api/health returns service status', async () => {
  const { baseUrl, cleanup } = await startTestServer();
  try {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const json = await res.json();
    assert.equal(json.ok, true);
    assert.equal(json.service, 'icast-2027-api');
    assert.equal(json.secretariatEmail, 'ieee.iimtugncsb@gmail.com');
  } finally {
    await cleanup();
  }
});

test('POST /api/contact validates inputs and persists inquiry', async () => {
  const { baseUrl, cleanup } = await startTestServer();
  try {
    const badRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Dr. Sharma',
        email: 'not-an-email',
        topic: 'Paper Submission & CFP',
        message: 'Testing invalid email',
      }),
    });
    assert.equal(badRes.status, 400);
    const badJson = await badRes.json();
    assert.equal(badJson.ok, false);
    assert.equal(badJson.field, 'email');

    const goodRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Dr. A. Sharma, IIT Delhi',
        email: 'sharma@iitd.ac.in',
        topic: 'Paper Submission & CFP',
        message: 'Inquiry regarding IEEE 4-page template margins.',
      }),
    });
    assert.equal(goodRes.status, 201);
    const goodJson = await goodRes.json();
    assert.equal(goodJson.ok, true);
    assert.match(goodJson.referenceId, /^ICAST-INQ-[A-F0-9]{6}$/);

    const statsRes = await fetch(`${baseUrl}/api/stats`);
    const statsJson = await statsRes.json();
    assert.equal(statsJson.totalInquiries, 1);
    assert.equal(statsJson.totalSubmissions, 0);
  } finally {
    await cleanup();
  }
});

test('POST /api/submissions validates portal and persists manuscript intent', async () => {
  const { baseUrl, cleanup } = await startTestServer();
  try {
    const badRes = await fetch(`${baseUrl}/api/submissions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        authorName: 'A. Verma',
        authorEmail: 'verma@iimt.edu',
        paperTitle: 'Graphene Quantum Hall Magnetometer',
        track: 'Quantum Sensors & Physics',
        portal: 'UnknownPortal',
      }),
    });
    assert.equal(badRes.status, 400);

    const goodRes = await fetch(`${baseUrl}/api/submissions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        authorName: 'A. Verma',
        authorEmail: 'verma@iimt.edu',
        affiliation: 'IIMT University',
        paperTitle: 'Graphene Quantum Hall Magnetometer',
        track: 'Quantum Sensors',
        portal: 'CMT',
      }),
    });
    assert.equal(goodRes.status, 201);
    const goodJson = await goodRes.json();
    assert.equal(goodJson.ok, true);
    assert.match(goodJson.submissionId, /^ICAST-2027-[A-F0-9]{6}$/);
    assert.equal(goodJson.submission.portal, 'CMT');

    const unauthRes = await fetch(`${baseUrl}/api/admin/records`);
    assert.equal(unauthRes.status, 401);

    const authRes = await fetch(`${baseUrl}/api/admin/records`, {
      headers: { 'x-admin-token': 'test-secret-token' },
    });
    assert.equal(authRes.status, 200);
    const authJson = await authRes.json();
    assert.equal(authJson.submissions.length, 1);
    assert.equal(authJson.submissions[0].submissionId, goodJson.submissionId);
  } finally {
    await cleanup();
  }
});

test('Vercel serverless handlers handle pre-parsed JSON body and method checks', async () => {
  const tempDir = await mkdtemp(path.join(os.tmpdir(), 'icast-vercel-test-'));
  const prevDataDir = process.env.DATA_DIR;
  process.env.DATA_DIR = tempDir;

  try {
    const { default: healthHandler } = await import('../api/health.mjs');
    const { default: contactHandler } = await import('../api/contact.mjs');
    const { default: submissionsHandler } = await import('../api/submissions.mjs');

    const invoke = async (handler, req) => {
      let statusCode = 0;
      let rawBody = '';
      const res = {
        writeHead(code) {
          statusCode = code;
        },
        end(chunk) {
          rawBody += chunk ? String(chunk) : '';
        },
      };
      await handler(req, res);
      return { statusCode, body: JSON.parse(rawBody) };
    };

    const hRes = await invoke(healthHandler, { method: 'GET' });
    assert.equal(hRes.statusCode, 200);
    assert.equal(hRes.body.ok, true);

    const methodRes = await invoke(contactHandler, { method: 'GET' });
    assert.equal(methodRes.statusCode, 405);

    const cRes = await invoke(contactHandler, {
      method: 'POST',
      body: {
        name: 'Prof. Kumar',
        email: 'kumar@university.edu',
        topic: 'Technical Tracks & Review',
        message: 'Testing Vercel pre-parsed body support.',
      },
    });
    assert.equal(cRes.statusCode, 201);
    assert.match(cRes.body.referenceId, /^ICAST-INQ-[A-F0-9]{6}$/);

    const sRes = await invoke(submissionsHandler, {
      method: 'POST',
      body: {
        authorName: 'Prof. Kumar',
        authorEmail: 'kumar@university.edu',
        paperTitle: 'Photonic Biosensor Array',
        track: 'Biosensors',
        portal: 'CMT',
      },
    });
    assert.equal(sRes.statusCode, 201);
    assert.match(sRes.body.submissionId, /^ICAST-2027-[A-F0-9]{6}$/);
  } finally {
    if (prevDataDir === undefined) {
      delete process.env.DATA_DIR;
    } else {
      process.env.DATA_DIR = prevDataDir;
    }
    await rm(tempDir, { recursive: true, force: true });
  }
});
