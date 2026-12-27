import crypto from 'node:crypto';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const MAX_BODY_BYTES = 16 * 1024;
const rateBuckets = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return false;
}

function sanitizeSingleLine(value) {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded[0]) {
    return String(forwarded[0]).trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

async function parseJsonBody(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return req.body;
  }

  if (typeof req.body === 'string') {
    if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) return null;
    try {
      const parsed = JSON.parse(req.body);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch {
      return null;
    }
  }

  if (Buffer.isBuffer(req.body)) {
    if (req.body.length > MAX_BODY_BYTES) return null;
    try {
      const parsed = JSON.parse(req.body.toString('utf8'));
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch {
      return null;
    }
  }

  // Fallback: read stream directly if Vercel did not pre-parse req.body
  if (typeof req[Symbol.asyncIterator] === 'function') {
    const chunks = [];
    let totalBytes = 0;
    for await (const chunk of req) {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      totalBytes += buf.length;
      if (totalBytes > MAX_BODY_BYTES) return null;
      chunks.push(buf);
    }
    if (chunks.length === 0) return null;
    try {
      const parsed = JSON.parse(Buffer.concat(chunks).toString('utf8'));
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch {
      return null;
    }
  }

  return null;
}

function sendJson(res, statusCode, payload) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.status(statusCode).json(payload);
    return;
  }
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    return;
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    sendJson(res, 429, {
      ok: false,
      error:
        'Too many enquiries submitted recently. Please wait a few minutes or email Cheryl directly.',
    });
    return;
  }

  const parsedBody = await parseJsonBody(req);
  if (!parsedBody) {
    sendJson(res, 400, { ok: false, error: 'Invalid request payload.' });
    return;
  }

  // Honeypot rejection for automated submissions
  if (typeof parsedBody.website === 'string' && parsedBody.website.trim().length > 0) {
    sendJson(res, 400, { ok: false, error: 'Submission could not be verified.' });
    return;
  }

  const fullName =
    typeof parsedBody.fullName === 'string' ? sanitizeSingleLine(parsedBody.fullName) : '';
  const email =
    typeof parsedBody.email === 'string' ? sanitizeSingleLine(parsedBody.email) : '';
  const subject =
    typeof parsedBody.subject === 'string' ? sanitizeSingleLine(parsedBody.subject) : '';
  const message =
    typeof parsedBody.message === 'string' ? parsedBody.message.trim() : '';

  const fieldErrors = {};
  if (fullName.length < 2 || fullName.length > 120) {
    fieldErrors.fullName = 'Full name must be between 2 and 120 characters.';
  }
  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    fieldErrors.email = 'Please provide a valid email address.';
  }
  if (subject.length < 2 || subject.length > 180) {
    fieldErrors.subject = 'Subject must be between 2 and 180 characters.';
  }
  if (message.length < 10 || message.length > 4000) {
    fieldErrors.message = 'Message must be between 10 and 4,000 characters.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    sendJson(res, 400, {
      ok: false,
      error: 'Please review the highlighted fields and try again.',
      fieldErrors,
    });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const recipientEmail =
    process.env.CONTACT_RECIPIENT_EMAIL?.trim() || 'cherylokpuruka@gmail.com';

  if (!apiKey || !fromEmail) {
    sendJson(res, 503, {
      ok: false,
      error:
        'Email delivery is not configured on this deployment yet. Please email cherylokpuruka@gmail.com directly.',
    });
    return;
  }

  const referenceId = `CO-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipientEmail],
        reply_to: email,
        subject: `[Portfolio Enquiry ${referenceId}] ${subject}`,
        text: [
          `Reference: ${referenceId}`,
          `From: ${fullName} <${email}>`,
          `Subject: ${subject}`,
          '',
          message,
        ].join('\n'),
      }),
    });

    if (!response.ok) {
      const errText = await response.text().catch(() => 'Unknown provider error');
      console.error('Resend API error:', response.status, errText);
      const userMessage =
        response.status === 403
          ? 'Email sender verification restriction: with onboarding@resend.dev, CONTACT_RECIPIENT_EMAIL must match your Resend account email (or verify a custom domain).'
          : 'We could not complete email delivery right now. Please try again shortly or email cherylokpuruka@gmail.com directly.';
      sendJson(res, 502, { ok: false, error: userMessage });
      return;
    }

    sendJson(res, 201, {
      ok: true,
      referenceId,
      deliveredVia: 'email',
    });
  } catch (error) {
    console.error('Contact serverless error:', error instanceof Error ? error.message : error);
    sendJson(res, 502, {
      ok: false,
      error:
        'We could not complete email delivery right now. Please try again shortly or email cherylokpuruka@gmail.com directly.',
    });
  }
}
