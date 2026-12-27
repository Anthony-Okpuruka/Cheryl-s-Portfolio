import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import express from 'express';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const DATA_DIR = path.resolve(process.cwd(), 'data');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.json');
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Simple in-memory per-IP rate limiter (max 5 submissions per 15 minutes)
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

interface StoredEnquiry {
  referenceId: string;
  receivedAt: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  deliveredVia: 'email' | 'server_archive';
}

async function appendEnquiryRecord(record: StoredEnquiry): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });

  // Confinement check ensuring write target strictly remains inside DATA_DIR
  if (!ENQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path configuration.');
  }

  let existing: StoredEnquiry[] = [];
  try {
    const raw = await fs.readFile(ENQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed as StoredEnquiry[];
    }
  } catch {
    existing = [];
  }

  existing.push(record);
  await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf8');
}

async function sendViaResendIfConfigured(enquiry: {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  referenceId: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const recipientEmail =
    process.env.CONTACT_RECIPIENT_EMAIL?.trim() || 'cherylokpuruka@gmail.com';

  if (!apiKey || !fromEmail) {
    return false;
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [recipientEmail],
      reply_to: enquiry.email,
      subject: `[Portfolio Enquiry ${enquiry.referenceId}] ${enquiry.subject}`,
      text: [
        `Reference: ${enquiry.referenceId}`,
        `From: ${enquiry.fullName} <${enquiry.email}>`,
        `Subject: ${enquiry.subject}`,
        '',
        enquiry.message,
      ].join('\n'),
    }),
  });

  if (!response.ok) {
    const errText = await response.text().catch(() => 'Unknown provider error');
    throw new Error(`Email service returned ${response.status}: ${errText}`);
  }

  return true;
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many enquiries submitted recently. Please wait a few minutes or email Cheryl directly.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    // Silent honeypot rejection for automated bots
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(400).json({ ok: false, error: 'Submission could not be verified.' });
      return;
    }

    const fullName = typeof body.fullName === 'string' ? sanitizeSingleLine(body.fullName) : '';
    const email = typeof body.email === 'string' ? sanitizeSingleLine(body.email) : '';
    const subject = typeof body.subject === 'string' ? sanitizeSingleLine(body.subject) : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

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

    const referenceId = `CO-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    try {
      const sentByEmail = await sendViaResendIfConfigured({
        fullName,
        email,
        subject,
        message,
        referenceId,
      });

      const deliveredVia: 'email' | 'server_archive' = sentByEmail
        ? 'email'
        : 'server_archive';

      await appendEnquiryRecord({
        referenceId,
        receivedAt: new Date().toISOString(),
        fullName,
        email,
        subject,
        message,
        deliveredVia,
      });

      res.status(201).json({
        ok: true,
        referenceId,
        deliveredVia,
      });
    } catch (error) {
      console.error('Contact enquiry error:', error instanceof Error ? error.message : error);
      res.status(502).json({
        ok: false,
        error:
          'We could not complete delivery right now. Please try again shortly or email cherylokpuruka@gmail.com directly.',
      });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Cheryl Okpuruka portfolio server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
