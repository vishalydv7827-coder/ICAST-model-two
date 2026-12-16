const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ALLOWED_PORTALS = new Set(['CMT', 'EasyChair', 'Microsoft CMT']);

export class PayloadError extends Error {
  constructor(status, message, field) {
    super(message);
    this.status = status;
    this.field = field;
  }
}

export async function readJsonBody(req, maxBytes = 64 * 1024) {
  // Support serverless runtimes (e.g. Vercel) that pre-parse `req.body`.
  if (req && req.body !== undefined) {
    if (typeof req.body === 'string') {
      const trimmed = req.body.trim();
      if (!trimmed) {
        throw new PayloadError(400, 'Request body must be valid JSON.');
      }
      if (Buffer.byteLength(trimmed, 'utf8') > maxBytes) {
        throw new PayloadError(413, 'Request payload exceeds size limit.');
      }
      try {
        const parsed = JSON.parse(trimmed);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          throw new PayloadError(400, 'Request body must be a JSON object.');
        }
        return parsed;
      } catch (err) {
        if (err instanceof PayloadError) throw err;
        throw new PayloadError(400, 'Malformed JSON payload.');
      }
    }

    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      throw new PayloadError(400, 'Request body must be a JSON object.');
    }
    if (Buffer.byteLength(JSON.stringify(req.body), 'utf8') > maxBytes) {
      throw new PayloadError(413, 'Request payload exceeds size limit.');
    }
    return req.body;
  }

  const chunks = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    totalBytes += chunk.length;
    if (totalBytes > maxBytes) {
      throw new PayloadError(413, 'Request payload exceeds size limit.');
    }
    chunks.push(chunk);
  }

  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) {
    throw new PayloadError(400, 'Request body must be valid JSON.');
  }

  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new PayloadError(400, 'Request body must be a JSON object.');
    }
    return parsed;
  } catch (err) {
    if (err instanceof PayloadError) throw err;
    throw new PayloadError(400, 'Malformed JSON payload.');
  }
}

function cleanText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

export function validateContactPayload(body) {
  const name = cleanText(body.name);
  const email = cleanText(body.email).toLowerCase();
  const topic = cleanText(body.topic) || 'General Inquiry';
  const message = cleanText(body.message);

  if (name.length < 2 || name.length > 120) {
    return {
      ok: false,
      field: 'name',
      error: 'Please enter your full name and affiliation (2–120 characters).',
    };
  }

  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return {
      ok: false,
      field: 'email',
      error: 'Please provide a valid email address.',
    };
  }

  if (topic.length > 80) {
    return {
      ok: false,
      field: 'topic',
      error: 'Inquiry topic must be 80 characters or fewer.',
    };
  }

  if (message.length < 5 || message.length > 3000) {
    return {
      ok: false,
      field: 'message',
      error: 'Please enter a message between 5 and 3000 characters.',
    };
  }

  return { ok: true, data: { name, email, topic, message } };
}

export function validateSubmissionPayload(body) {
  const authorName = cleanText(body.authorName);
  const authorEmail = cleanText(body.authorEmail).toLowerCase();
  const affiliation = cleanText(body.affiliation);
  const paperTitle = cleanText(body.paperTitle);
  const track = cleanText(body.track);
  const portal = cleanText(body.portal);

  if (authorName.length < 2 || authorName.length > 120) {
    return {
      ok: false,
      field: 'authorName',
      error: 'Corresponding author name must be 2–120 characters.',
    };
  }

  if (!EMAIL_REGEX.test(authorEmail) || authorEmail.length > 160) {
    return {
      ok: false,
      field: 'authorEmail',
      error: 'Please provide a valid corresponding author email address.',
    };
  }

  if (affiliation.length > 160) {
    return {
      ok: false,
      field: 'affiliation',
      error: 'Affiliation must be 160 characters or fewer.',
    };
  }

  if (paperTitle.length < 4 || paperTitle.length > 240) {
    return {
      ok: false,
      field: 'paperTitle',
      error: 'Manuscript title must be 4–240 characters.',
    };
  }

  if (track.length < 2 || track.length > 120) {
    return {
      ok: false,
      field: 'track',
      error: 'Please select a valid technical track.',
    };
  }

  if (!ALLOWED_PORTALS.has(portal)) {
    return {
      ok: false,
      field: 'portal',
      error: 'Submission portal must be CMT.',
    };
  }

  return {
    ok: true,
    data: {
      authorName,
      authorEmail,
      affiliation,
      paperTitle,
      track,
      portal,
    },
  };
}
