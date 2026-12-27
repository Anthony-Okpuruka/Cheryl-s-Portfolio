import crypto from 'node:crypto';

interface ApiRequest {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}

interface ApiResponse {
  setHeader(name: string, value: string): void;
  status(code: number): ApiResponse;
  json(payload: unknown): void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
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

function sanitizeSingleLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function getClientIp(req: ApiRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded[0]) {
    return forwarded[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ ok: false, error: 'Method not allowed.' });
    return;
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    res.status(429).json({
      ok: false,
      error:
        'Too many enquiries submitted recently. Please wait a few minutes or email Cheryl directly.',
    });
    return;
  }

  let parsedBody: Record<string, unknown> | null = null;
  if (typeof req.body === 'string') {
    try {
      const parsed = JSON.parse(req.body);
      if (parsed && typeof parsed === 'object') {
        parsedBody = parsed as Record<string, unknown>;
      }
    } catch {
      parsedBody = null;
    }
  } else if (req.body && typeof req.body === 'object') {
    parsedBody = req.body as Record<string, unknown>;
  }

  if (!parsedBody) {
    res.status(400).json({ ok: false, error: 'Invalid request payload.' });
    return;
  }

  // Honeypot rejection for automated submissions
  if (typeof parsedBody.website === 'string' && parsedBody.website.trim().length > 0) {
    res.status(400).json({ ok: false, error: 'Submission could not be verified.' });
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

  const fieldErrors: Record<string, string> = {};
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
    res.status(400).json({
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
    res.status(503).json({
      ok: false,
      error:
        'Email delivery is not yet configured on this deployment. Please email cherylokpuruka@gmail.com directly.',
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
      res.status(502).json({
        ok: false,
        error:
          'We could not complete email delivery right now. Please try again shortly or email cherylokpuruka@gmail.com directly.',
      });
      return;
    }

    res.status(201).json({
      ok: true,
      referenceId,
      deliveredVia: 'email',
    });
  } catch (error) {
    console.error('Contact serverless error:', error instanceof Error ? error.message : error);
    res.status(502).json({
      ok: false,
      error:
        'We could not complete email delivery right now. Please try again shortly or email cherylokpuruka@gmail.com directly.',
    });
  }
}
