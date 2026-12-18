import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

interface ContactRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  serviceInterest?: string;
  message: string;
  consent: boolean;
  submittedAt: string;
}

interface ApplicationRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  experienceYears: string;
  noticePeriod: string;
  role: string;
  linkedinUrl?: string;
  resumeName: string;
  resumeSizeBytes: number;
  consent: boolean;
  submittedAt: string;
}

const DATA_DIR = path.join(__dirname, 'data');
const CONTACTS_FILE = path.join(DATA_DIR, 'contact-enquiries.json');
const APPLICATIONS_FILE = path.join(DATA_DIR, 'career-applications.json');

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function appendJsonRecord<T>(filePath: string, record: T): void {
  ensureDataDir();
  let existing: T[] = [];
  if (fs.existsSync(filePath)) {
    try {
      const raw = fs.readFileSync(filePath, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed as T[];
      }
    } catch {
      existing = [];
    }
  }
  existing.push(record);
  fs.writeFileSync(filePath, JSON.stringify(existing, null, 2), 'utf-8');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[^\d]/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

const ALL_SITE_PATHS = [
  '/',
  '/about',
  '/company',
  '/team',
  '/services',
  '/services/product-development',
  '/services/software-services',
  '/services/testing',
  '/services/consulting',
  '/industries',
  '/industries/automotive',
  '/industries/aerospace',
  '/industries/agriculture',
  '/industries/medical',
  '/delivery-models',
  '/talent',
  '/case-studies',
  '/insights',
  '/careers',
  '/contact',
  '/privacy',
  '/terms',
  '/styleguide',
  '/sitemap',
];

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Basic security headers (preserve iframe embed compatibility in AI Studio)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'katmine-web',
      timestamp: new Date().toISOString(),
    });
  });

  app.post('/api/contact', (req, res) => {
    const body = req.body ?? {};
    const name = sanitizeText(body.name, 120);
    const email = sanitizeText(body.email, 160);
    const phone = sanitizeText(body.phone, 40);
    const company = sanitizeText(body.company, 140);
    const serviceInterest = sanitizeText(body.serviceInterest, 100);
    const message = sanitizeText(body.message, 3000);
    const consent = body.consent === true || body.consent === 'true' || body.consent === 'on';

    if (name.length < 2) {
      res.status(400).json({ status: 'error', message: 'Please enter your full name (minimum 2 characters).' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ status: 'error', message: 'Please enter a valid business or personal email address.' });
      return;
    }
    if (!isValidPhone(phone)) {
      res.status(400).json({ status: 'error', message: 'Please enter a valid contact phone number.' });
      return;
    }
    if (message.length < 10) {
      res.status(400).json({ status: 'error', message: 'Please describe your engineering requirement (at least 10 characters).' });
      return;
    }
    if (!consent) {
      res.status(400).json({ status: 'error', message: 'DPDP Act 2023 consent is required before submitting your enquiry.' });
      return;
    }

    const record: ContactRecord = {
      id: `ENQ-${Date.now().toString(36).toUpperCase()}`,
      name,
      email,
      phone,
      company: company || undefined,
      serviceInterest: serviceInterest || undefined,
      message,
      consent: true,
      submittedAt: new Date().toISOString(),
    };

    try {
      appendJsonRecord(CONTACTS_FILE, record);
    } catch {
      res.status(500).json({ status: 'error', message: 'Unable to record enquiry at this time. Please email info@katmine.com.' });
      return;
    }

    res.status(201).json({
      status: 'ok',
      id: record.id,
      message: 'Thank you. Your project enquiry has been recorded and routed to our engineering team.',
    });
  });

  app.post('/api/apply', (req, res) => {
    const body = req.body ?? {};
    const fullName = sanitizeText(body.fullName, 120);
    const email = sanitizeText(body.email, 160);
    const phone = sanitizeText(body.phone, 40);
    const location = sanitizeText(body.location, 120);
    const experienceYears = sanitizeText(body.experienceYears, 40);
    const noticePeriod = sanitizeText(body.noticePeriod, 60);
    const role = sanitizeText(body.role, 120);
    const linkedinUrl = sanitizeText(body.linkedinUrl, 300);
    const resumeName = sanitizeText(body.resumeName, 200);
    const resumeSizeBytes = Number(body.resumeSizeBytes || 0);
    const consent = body.consent === true || body.consent === 'true' || body.consent === 'on';

    if (fullName.length < 2) {
      res.status(400).json({ status: 'error', message: 'Please enter your full name.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ status: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    if (!isValidPhone(phone)) {
      res.status(400).json({ status: 'error', message: 'Please enter a valid phone number.' });
      return;
    }
    if (!location || !experienceYears || !noticePeriod || !role) {
      res.status(400).json({ status: 'error', message: 'Location, experience, notice period, and target role are required.' });
      return;
    }
    if (!resumeName || !/\.(pdf|doc|docx)$/i.test(resumeName)) {
      res.status(400).json({ status: 'error', message: 'Please attach a resume in PDF, DOC, or DOCX format.' });
      return;
    }
    if (!Number.isFinite(resumeSizeBytes) || resumeSizeBytes <= 0 || resumeSizeBytes > 5 * 1024 * 1024) {
      res.status(400).json({ status: 'error', message: 'Resume file must be non-empty and under 5 MB.' });
      return;
    }
    if (linkedinUrl && !/^https?:\/\/.+/i.test(linkedinUrl)) {
      res.status(400).json({ status: 'error', message: 'LinkedIn / Portfolio URL must start with http:// or https://.' });
      return;
    }
    if (!consent) {
      res.status(400).json({ status: 'error', message: 'DPDP Act 2023 consent is required to submit your application.' });
      return;
    }

    const record: ApplicationRecord = {
      id: `APP-${Date.now().toString(36).toUpperCase()}`,
      fullName,
      email,
      phone,
      location,
      experienceYears,
      noticePeriod,
      role,
      linkedinUrl: linkedinUrl || undefined,
      resumeName,
      resumeSizeBytes,
      consent: true,
      submittedAt: new Date().toISOString(),
    };

    try {
      appendJsonRecord(APPLICATIONS_FILE, record);
    } catch {
      res.status(500).json({ status: 'error', message: 'Unable to record application at this time. Please email info@katmine.com.' });
      return;
    }

    res.status(201).json({
      status: 'ok',
      id: record.id,
      message: 'Application recorded. Our engineering hiring team will review your profile and reach out via info@katmine.com.',
    });
  });

  app.get('/robots.txt', (req, res) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        `Sitemap: ${baseUrl.replace(/\/$/, '')}/sitemap.xml`,
      ].join('\n')
    );
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = (process.env.APP_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    const urls = ALL_SITE_PATHS.map(
      (route) => `  <url>\n    <loc>${baseUrl}${route}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${route === '/' ? '1.0' : '0.8'}</priority>\n  </url>`
    ).join('\n');

    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
    );
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KatMine server listening on http://0.0.0.0:${PORT} (${IS_PROD ? 'production' : 'development'})`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start KatMine server:', err);
  process.exit(1);
});
