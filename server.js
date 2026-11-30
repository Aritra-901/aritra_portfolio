import 'dotenv/config';
import express from 'express';
import nodemailer from 'nodemailer';
import { createServer as createHttpServer } from 'node:http';
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';

const root = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const httpServer = createHttpServer(app);
const isProduction =
  process.env.NODE_ENV === 'production' || process.argv.includes('--production');

app.disable('x-powered-by');
app.use(express.json({ limit: '10kb' }));

app.post('/api/contact', async (req, res) => {
  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ error: 'Please submit a valid contact form.' });
  }

  const firstName = typeof body.firstName === 'string' ? body.firstName.trim() : '';
  const lastName = typeof body.lastName === 'string' ? body.lastName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (!firstName || !lastName || !email || !subject || !message) {
    return res.status(400).json({ error: 'Please complete every field before sending.' });
  }
  if (
    firstName.length > 80 ||
    lastName.length > 80 ||
    email.length > 254 ||
    subject.length > 180 ||
    message.length > 5000 ||
    /[\r\n]/.test(subject)
  ) {
    return res.status(400).json({ error: 'One or more fields exceed the allowed length.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '');
  const to = process.env.CONTACT_TO_EMAIL?.trim() || 'aritras1999@gmail.com';

  if (!gmailUser || !gmailAppPassword) {
    console.error('Contact email is not configured: set GMAIL_USER and GMAIL_APP_PASSWORD.');
    return res.status(503).json({
      error: 'Email delivery is not configured yet. Please contact me using the email address shown.',
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
    });

    await transporter.sendMail({
      from: { name: 'Aritra Portfolio', address: gmailUser },
      to,
      replyTo: email,
      subject,
      text: message,
    });

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error(
      'Gmail SMTP contact request failed:',
      error instanceof Error ? error.message : 'Unknown network error'
    );
    return res.status(502).json({
      error: 'Email delivery failed. Please try again later or contact me directly.',
    });
  }
});

app.use((error, _req, res, _next) => {
  if (error?.type === 'entity.too.large') {
    return res.status(413).json({ error: 'The submitted message is too large.' });
  }
  if (error instanceof SyntaxError && 'body' in error) {
    return res.status(400).json({ error: 'Please submit a valid contact form.' });
  }

  console.error('Request handling failed:', error);
  return res.status(500).json({ error: 'The request could not be completed.' });
});

if (isProduction) {
  const dist = path.join(root, 'dist');
  if (!existsSync(path.join(dist, 'index.html'))) {
    throw new Error('Production build is missing. Run npm run build before starting the server.');
  }
  app.use(express.static(dist));
  app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
} else {
  const vite = await createViteServer({
    root,
    server: {
      middlewareMode: true,
      hmr: process.env.DISABLE_HMR === 'true' ? false : { server: httpServer },
    },
    appType: 'custom',
  });
  app.use(vite.middlewares);
  app.get('*', async (req, res, next) => {
    try {
      const template = await readFile(path.join(root, 'index.html'), 'utf8');
      const html = await vite.transformIndexHtml(req.originalUrl, template);
      res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
    } catch (error) {
      vite.ssrFixStacktrace(error);
      next(error);
    }
  });
}

const port = Number(process.env.PORT) || 3000;
httpServer.listen(port, '0.0.0.0', () => {
  console.log(`Portfolio server listening on port ${port}.`);
});
