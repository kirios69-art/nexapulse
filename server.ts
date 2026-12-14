import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d][\d\s().-]{6,20}$/;

interface ContactPayload {
  nome?: unknown;
  email?: unknown;
  telefono?: unknown;
  servizio?: unknown;
  messaggio?: unknown;
  source?: unknown;
}

async function createServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '64kb' }));

  // Backend-ready contact submission endpoint
  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = (req.body || {}) as ContactPayload;

    const nome = typeof body.nome === 'string' ? body.nome.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const telefono = typeof body.telefono === 'string' ? body.telefono.trim() : '';
    const servizio =
      typeof body.servizio === 'string' && body.servizio.trim()
        ? body.servizio.trim()
        : 'Consulenza Strategica Generale';
    const messaggio = typeof body.messaggio === 'string' ? body.messaggio.trim() : '';

    if (nome.length < 2 || nome.length > 120) {
      res.status(400).json({
        ok: false,
        message: 'Inserisci un nominativo valido (minimo 2 caratteri).',
      });
      return;
    }

    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      res.status(400).json({
        ok: false,
        message: 'Inserisci un indirizzo email valido.',
      });
      return;
    }

    if (!PHONE_REGEX.test(telefono)) {
      res.status(400).json({
        ok: false,
        message: 'Inserisci un numero di telefono valido.',
      });
      return;
    }

    if (messaggio.length < 10 || messaggio.length > 3000) {
      res.status(400).json({
        ok: false,
        message: 'Descrivi brevemente il progetto (almeno 10 caratteri).',
      });
      return;
    }

    const submissionRecord = {
      id: `nxp_${Date.now()}`,
      receivedAt: new Date().toISOString(),
      nome,
      email,
      telefono,
      servizio,
      messaggio,
      source: typeof body.source === 'string' ? body.source : 'nexapulse.it',
    };

    // Optional webhook / CRM integration via environment variable
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        const webhookRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(submissionRecord),
        });
        if (!webhookRes.ok) {
          console.error('Webhook delivery returned non-OK status:', webhookRes.status);
        }
      } catch (err) {
        console.error('Webhook forwarding failed:', err);
      }
    }

    res.status(200).json({
      ok: true,
      id: submissionRecord.id,
      message:
        'Grazie! La tua richiesta è stata registrata. Andrea ti ricontatterà entro 24 ore lavorative.',
    });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`NEXAPULSE server listening on port ${port}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
