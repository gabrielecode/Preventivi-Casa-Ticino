import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SERVICE_OPTIONS } from './src/data/landingData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface QuoteRequestPayload {
  serviceType: string;
  fullName: string;
  phone: string;
  cityZip: string;
  email?: string;
  notes?: string;
  privacyAccepted: boolean;
  website?: string;
}

interface StoredQuote extends QuoteRequestPayload {
  referenceCode: string;
  submittedAt: string;
}

const VALID_SERVICES = new Set<string>(SERVICE_OPTIONS);

const recentSubmissions: StoredQuote[] = [];

function normalizePhone(raw: string): string {
  return raw.replace(/[\s().-]+/g, '');
}

function isValidPhone(raw: string): boolean {
  const normalized = normalizePhone(raw);
  return /^\+?\d{8,15}$/.test(normalized);
}

function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHeaderText(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/preventivi', async (req: Request, res: Response) => {
    const body = req.body as Partial<QuoteRequestPayload> | undefined;

    if (!body || typeof body !== 'object') {
      res.status(400).json({
        error: 'Richiesta non valida. Compila tutti i campi obbligatori del modulo.',
      });
      return;
    }

    const serviceType = typeof body.serviceType === 'string' ? body.serviceType.trim() : '';
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const cityZip = typeof body.cityZip === 'string' ? body.cityZip.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const notes = typeof body.notes === 'string' ? body.notes.trim().slice(0, 1200) : '';
    const privacyAccepted = body.privacyAccepted === true;
    const website = typeof body.website === 'string' ? body.website.trim() : '';

    // Honeypot check: respond 201 silently without sending or storing anything
    if (website.length > 0) {
      const now = new Date();
      const randomSuffix = Math.floor(1000 + Math.random() * 9000);
      res.status(201).json({
        referenceCode: `TI-${now.getFullYear()}-${randomSuffix}`,
        submittedAt: now.toISOString(),
        serviceType: VALID_SERVICES.has(serviceType) ? serviceType : SERVICE_OPTIONS[0],
        cityZip: cityZip || 'Ticino',
      });
      return;
    }

    const fieldErrors: Record<string, string> = {};

    if (!VALID_SERVICES.has(serviceType)) {
      fieldErrors.serviceType = 'Seleziona il tipo di intervento desiderato dall’elenco.';
    }
    if (fullName.length < 2) {
      fieldErrors.fullName = 'Inserisci nome e cognome completi (almeno 2 caratteri).';
    }
    if (!isValidPhone(phone)) {
      fieldErrors.phone =
        'Inserisci un numero di telefono valido (es. +41 79 123 45 67 oppure 091 123 45 67).';
    }
    if (cityZip.length < 3) {
      fieldErrors.cityZip = 'Indica il Comune o il NPA in Ticino (es. 6900 Lugano).';
    }
    if (email.length > 0 && !isValidEmail(email)) {
      fieldErrors.email =
        'L’indirizzo e-mail non è valido: controlla il formato (es. nome@esempio.ch) oppure lascia il campo vuoto.';
    }
    if (!privacyAccepted) {
      fieldErrors.privacyAccepted =
        'Spunta la casella di consenso al trattamento dei dati per inviare la richiesta.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(422).json({
        error: 'Controlla i campi evidenziati prima di inviare la richiesta.',
        fieldErrors,
      });
      return;
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const leadToEmail = process.env.LEAD_TO_EMAIL?.trim();
    const leadFromEmail = process.env.LEAD_FROM_EMAIL?.trim();

    if (!resendApiKey || !leadToEmail || !leadFromEmail) {
      console.error(
        'Configurazione email mancante: verifica RESEND_API_KEY, LEAD_TO_EMAIL e LEAD_FROM_EMAIL.'
      );
      res.status(500).json({
        error:
          'Servizio di inoltro richieste non configurato al momento. Riprova più tardi.',
      });
      return;
    }

    const now = new Date();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const referenceCode = `TI-${now.getFullYear()}-${randomSuffix}`;
    const submittedAt = now.toISOString();

    const textBody = [
      `Nuova richiesta di preventivo — Preventivi Casa Ticino`,
      `Riferimento: ${referenceCode}`,
      `Data invio (UTC): ${submittedAt}`,
      ``,
      `Servizio: ${serviceType}`,
      `Nome e cognome: ${fullName}`,
      `Telefono: ${phone}`,
      `Comune / NPA: ${cityZip}`,
      `E-mail: ${email || 'Non indicata'}`,
      `Note: ${notes || 'Nessuna nota'}`,
      `Consenso privacy: Sì`,
    ].join('\n');

    const htmlBody = `
      <h2>Nuova richiesta di preventivo — Preventivi Casa Ticino</h2>
      <p><strong>Riferimento:</strong> ${escapeHtml(referenceCode)}<br />
      <strong>Data invio (UTC):</strong> ${escapeHtml(submittedAt)}</p>
      <table cellpadding="6" cellspacing="0" border="0" style="border-collapse:collapse;">
        <tr><td><strong>Servizio:</strong></td><td>${escapeHtml(serviceType)}</td></tr>
        <tr><td><strong>Nome e cognome:</strong></td><td>${escapeHtml(fullName)}</td></tr>
        <tr><td><strong>Telefono:</strong></td><td>${escapeHtml(phone)}</td></tr>
        <tr><td><strong>Comune / NPA:</strong></td><td>${escapeHtml(cityZip)}</td></tr>
        <tr><td><strong>E-mail:</strong></td><td>${escapeHtml(email || 'Non indicata')}</td></tr>
        <tr><td><strong>Note:</strong></td><td>${escapeHtml(notes || 'Nessuna nota')}</td></tr>
        <tr><td><strong>Consenso privacy:</strong></td><td>Sì</td></tr>
      </table>
    `;

    try {
      const resendResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: leadFromEmail,
          to: [leadToEmail],
          ...(email ? { reply_to: sanitizeHeaderText(email) } : {}),
          subject: sanitizeHeaderText(
            `[${referenceCode}] Nuova richiesta: ${serviceType} (${cityZip})`
          ),
          text: textBody,
          html: htmlBody,
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (!resendResponse.ok) {
        const errorText = await resendResponse.text();
        console.error(`Errore Resend (${resendResponse.status}):`, errorText);
        res.status(500).json({
          error:
            'Non è stato possibile inviare la richiesta in questo momento. Riprova tra qualche istante.',
        });
        return;
      }
    } catch (err) {
      console.error('Errore di rete durante la chiamata a Resend:', err);
      res.status(500).json({
        error:
          'Errore temporaneo durante l’invio della richiesta. Verifica e riprova tra qualche istante.',
      });
      return;
    }

    const entry: StoredQuote = {
      referenceCode,
      serviceType,
      fullName,
      phone,
      cityZip,
      email: email || undefined,
      notes: notes || undefined,
      privacyAccepted,
      submittedAt,
    };

    recentSubmissions.unshift(entry);
    if (recentSubmissions.length > 100) {
      recentSubmissions.length = 100;
    }

    res.status(201).json({
      referenceCode: entry.referenceCode,
      submittedAt: entry.submittedAt,
      serviceType: entry.serviceType,
      cityZip: entry.cityZip,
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
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distPath, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build mancante.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server active on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
