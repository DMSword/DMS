import express from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

app.use(express.json({ limit: '100kb' }));

interface ContactSubmission {
  id: string;
  receivedAt: string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  websiteUrl: string;
  industry: string;
  services: string[];
  budget: string;
  details: string;
}

const demoSubmissions: ContactSubmission[] = [];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.post('/api/contact', (req, res) => {
  const body = req.body ?? {};
  const fullName = String(body.fullName ?? '').trim();
  const companyName = String(body.companyName ?? '').trim();
  const email = String(body.email ?? '').trim();
  const phone = String(body.phone ?? '').trim();
  const websiteUrl = String(body.websiteUrl ?? '').trim();
  const industry = String(body.industry ?? '').trim();
  const budget = String(body.budget ?? '').trim();
  const details = String(body.details ?? '').trim();
  const services = Array.isArray(body.services)
    ? body.services.map((s: unknown) => String(s).trim()).filter(Boolean).slice(0, 12)
    : [];

  const fieldErrors: Record<string, string> = {};
  if (fullName.length < 2) fieldErrors.fullName = 'Please enter your full name.';
  if (!EMAIL_RE.test(email)) fieldErrors.email = 'Please enter a valid work email address.';
  if (services.length === 0) fieldErrors.services = 'Select at least one service.';
  if (details.length < 15) {
    fieldErrors.details = 'Share at least a short sentence (15+ characters) about your goals.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return res.status(400).json({
      ok: false,
      message: 'Please review the highlighted fields before submitting.',
      fieldErrors,
    });
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  const referenceId = `DMS-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

  const record: ContactSubmission = {
    id: referenceId,
    receivedAt: new Date().toISOString(),
    fullName,
    companyName,
    email,
    phone,
    websiteUrl,
    industry,
    services,
    budget,
    details,
  };

  if (demoSubmissions.length > 200) demoSubmissions.shift();
  demoSubmissions.push(record);

  const deliveryMode = webhookUrl ? 'webhook_configured' : 'demo';

  return res.status(200).json({
    ok: true,
    mode: deliveryMode,
    referenceId,
    receivedAt: record.receivedAt,
    message:
      deliveryMode === 'demo'
        ? 'Demonstration mode: Your inquiry passed server validation and was recorded locally for this session. Connect a CRM or email webhook via CONTACT_WEBHOOK_URL for live delivery.'
        : 'Your inquiry has been received and logged for follow-up.',
  });
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

async function startServer() {
  if (!isProduction) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname);
    const indexHtml = fs.existsSync(path.join(distPath, 'index.html'))
      ? path.join(distPath, 'index.html')
      : path.resolve(__dirname, '../dist/index.html');
    const staticRoot = path.dirname(indexHtml);
    app.use(express.static(staticRoot));
    app.get('*', (_req, res) => {
      res.sendFile(indexHtml);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Digital Marketing Sword server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
