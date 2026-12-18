import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SERVICE_OPTIONS } from './src/data/landingData.ts';
import { isValidPhone, normalizeSwissPhone } from './src/utils/phone.ts';
import {
  RATE_LIMIT_WINDOW_MS,
  getClientIp,
  isRateLimited,
  generateReferenceCode,
  isValidEmail,
  normalizeOptionalWebsite,
  sanitizeForSheet,
} from './api/_lib/shared.ts';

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
  contact_ref_2?: string;
  elapsedMs?: number;
}

interface InstallerRequestPayload {
  companyName: string;
  contactName: string;
  phone: string;
  zones: string;
  services: string;
  website?: string;
  privacyAccepted: boolean;
  contact_ref_2?: string;
  elapsedMs?: number;
}

const VALID_SERVICES = new Set<string>(SERVICE_OPTIONS);

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
    const connectSrc = isProd ? "'self'" : "'self' ws: wss:";
    res.setHeader(
      'Content-Security-Policy',
      `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: https:; connect-src ${connectSrc}; frame-ancestors 'self' https://aistudio.google.com https://*.google.com https://*.googleusercontent.com; base-uri 'self'; form-action 'self';`
    );
    next();
  });

  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/preventivi', async (req: Request, res: Response) => {
    const clientIp = getClientIp(req);
    if (isRateLimited(clientIp, Date.now())) {
      res.setHeader('Retry-After', String(Math.ceil(RATE_LIMIT_WINDOW_MS / 1000)));
      res.status(429).json({
        error: 'Hai inviato troppe richieste in pochi minuti. Attendi qualche minuto prima di riprovare.',
      });
      return;
    }

    const body = req.body as Partial<QuoteRequestPayload> | undefined;

    if (!body || typeof body !== 'object') {
      res.status(400).json({
        error: 'Richiesta non valida. Compila tutti i campi obbligatori del modulo.',
      });
      return;
    }

    const serviceType = typeof body.serviceType === 'string' ? body.serviceType.trim() : '';
    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const phone = typeof body.phone === 'string' ? normalizeSwissPhone(body.phone) : '';
    const cityZip = typeof body.cityZip === 'string' ? body.cityZip.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const notes = typeof body.notes === 'string' ? body.notes.trim().slice(0, 1200) : '';
    const privacyAccepted = body.privacyAccepted === true;
    const contactRef2 = typeof body.contact_ref_2 === 'string' ? body.contact_ref_2.trim() : '';
    const elapsedMs =
      typeof body.elapsedMs === 'number' && Number.isFinite(body.elapsedMs)
        ? body.elapsedMs
        : undefined;

    const spamReasons: string[] = [];
    if (contactRef2.length > 0) {
      spamReasons.push('honeypot_filled');
    }
    if (elapsedMs === undefined || elapsedMs < 1500) {
      spamReasons.push('submitted_too_fast');
    }

    // Honeypot & timing check: respond 201 silently without sending or storing anything
    if (spamReasons.length > 0) {
      console.warn(`Richiesta preventivo bloccata (anti-spam): ${spamReasons.join(', ')}`);
      const now = new Date();
      res.status(201).json({
        referenceCode: generateReferenceCode(now),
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

    const appsScriptUrl = process.env.APPS_SCRIPT_URL?.trim();
    const appsScriptToken = process.env.APPS_SCRIPT_TOKEN?.trim();

    if (!appsScriptUrl || !appsScriptToken) {
      console.error(
        'Configurazione mancante: verifica APPS_SCRIPT_URL e APPS_SCRIPT_TOKEN.'
      );
      res.status(500).json({
        error:
          'Servizio di inoltro richieste non configurato al momento. Riprova più tardi.',
      });
      return;
    }

    const now = new Date();
    const referenceCode = generateReferenceCode(now);
    const submittedAt = now.toISOString();

    try {
      const appsScriptResponse = await fetch(appsScriptUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        redirect: 'follow',
        body: JSON.stringify({
          token: appsScriptToken,
          ref: referenceCode,
          serviceType,
          fullName: sanitizeForSheet(fullName),
          phone,
          cityZip,
          email,
          notes: sanitizeForSheet(notes),
        }),
        signal: AbortSignal.timeout(8000),
      });

      const responseText = await appsScriptResponse.text();
      let responseData: { ok?: unknown } | null = null;
      try {
        const parsed: unknown = JSON.parse(responseText);
        if (parsed && typeof parsed === 'object') {
          responseData = parsed as { ok?: unknown };
        }
      } catch {
        responseData = null;
      }

      if (!appsScriptResponse.ok || responseData?.ok !== true) {
        console.error(
          `Errore Apps Script (${appsScriptResponse.status}):`,
          responseText
        );
        res.status(500).json({
          error:
            'Non è stato possibile inviare la richiesta in questo momento. Riprova tra qualche istante.',
        });
        return;
      }
    } catch (err) {
      console.error('Errore di rete durante la chiamata a Apps Script:', err);
      res.status(500).json({
        error:
          'Errore temporaneo durante l’invio della richiesta. Verifica e riprova tra qualche istante.',
      });
      return;
    }

    res.status(201).json({
      referenceCode,
      submittedAt,
      serviceType,
      cityZip,
    });
  });

  app.post('/api/installatori', async (req: Request, res: Response) => {
    const clientIp = getClientIp(req);
    if (isRateLimited(clientIp, Date.now())) {
      res.setHeader('Retry-After', String(Math.ceil(RATE_LIMIT_WINDOW_MS / 1000)));
      res.status(429).json({
        error: 'Hai inviato troppe richieste in pochi minuti. Attendi qualche minuto prima di riprovare.',
      });
      return;
    }

    const body = req.body as Partial<InstallerRequestPayload> | undefined;

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({
        error: 'Richiesta non valida. Compila tutti i campi obbligatori del modulo.',
      });
      return;
    }

    const companyName = typeof body.companyName === 'string' ? body.companyName.trim().slice(0, 160) : '';
    const contactName = typeof body.contactName === 'string' ? body.contactName.trim().slice(0, 120) : '';
    const phone = typeof body.phone === 'string' ? normalizeSwissPhone(body.phone) : '';
    const zones = typeof body.zones === 'string' ? body.zones.trim().slice(0, 300) : '';
    const services = typeof body.services === 'string' ? body.services.trim().slice(0, 400) : '';
    const rawWebsite = typeof body.website === 'string' ? body.website.trim().slice(0, 240) : '';
    const websiteCheck = normalizeOptionalWebsite(rawWebsite);
    const privacyAccepted = body.privacyAccepted === true;
    const contactRef2 = typeof body.contact_ref_2 === 'string' ? body.contact_ref_2.trim() : '';
    const elapsedMs =
      typeof body.elapsedMs === 'number' && Number.isFinite(body.elapsedMs)
        ? body.elapsedMs
        : undefined;

    const spamReasons: string[] = [];
    if (contactRef2.length > 0) {
      spamReasons.push('honeypot_filled');
    }
    if (elapsedMs === undefined || elapsedMs < 1500) {
      spamReasons.push('submitted_too_fast');
    }

    if (spamReasons.length > 0) {
      console.warn(`Candidatura installatore bloccata (anti-spam): ${spamReasons.join(', ')}`);
      const now = new Date();
      res.status(201).json({
        referenceCode: generateReferenceCode(now),
        submittedAt: now.toISOString(),
        companyName: companyName || 'Azienda partner',
      });
      return;
    }

    const fieldErrors: Record<string, string> = {};

    if (companyName.length < 2) {
      fieldErrors.companyName = 'Inserisci la ragione sociale o il nome dell’azienda.';
    }
    if (contactName.length < 2) {
      fieldErrors.contactName = 'Inserisci il nome del referente commerciale o tecnico.';
    }
    if (!isValidPhone(phone)) {
      fieldErrors.phone =
        'Inserisci un numero di telefono valido (es. +41 79 123 45 67 oppure 091 123 45 67).';
    }
    if (zones.length < 2) {
      fieldErrors.zones = 'Indica le zone o i distretti serviti in Canton Ticino.';
    }
    if (services.length < 2) {
      fieldErrors.services = 'Indica i servizi offerti (es. finestre, tende da sole, pergole).';
    }
    if (!websiteCheck.valid) {
      fieldErrors.website =
        'Inserisci un indirizzo web valido (es. https://www.azienda.ch) oppure lascia il campo vuoto.';
    }
    if (!privacyAccepted) {
      fieldErrors.privacyAccepted =
        'Spunta la casella di consenso al trattamento dei dati per inviare la candidatura.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(422).json({
        error: 'Controlla i campi evidenziati prima di inviare la candidatura.',
        fieldErrors,
      });
      return;
    }

    const appsScriptUrl = process.env.APPS_SCRIPT_URL?.trim();
    const appsScriptToken = process.env.APPS_SCRIPT_TOKEN?.trim();

    if (!appsScriptUrl || !appsScriptToken) {
      console.error(
        'Configurazione mancante: verifica APPS_SCRIPT_URL e APPS_SCRIPT_TOKEN.'
      );
      res.status(500).json({
        error:
          'Servizio di inoltro candidature non configurato al momento. Riprova più tardi.',
      });
      return;
    }

    const now = new Date();
    const referenceCode = generateReferenceCode(now);
    const submittedAt = now.toISOString();

    try {
      const appsScriptResponse = await fetch(appsScriptUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        redirect: 'follow',
        body: JSON.stringify({
          type: 'installatore',
          token: appsScriptToken,
          ref: referenceCode,
          companyName: sanitizeForSheet(companyName),
          contactName: sanitizeForSheet(contactName),
          phone,
          zones: sanitizeForSheet(zones),
          services: sanitizeForSheet(services),
          website: sanitizeForSheet(websiteCheck.value),
        }),
        signal: AbortSignal.timeout(8000),
      });

      const responseText = await appsScriptResponse.text();
      let responseData: { ok?: unknown } | null = null;
      try {
        const parsed: unknown = JSON.parse(responseText);
        if (parsed && typeof parsed === 'object') {
          responseData = parsed as { ok?: unknown };
        }
      } catch {
        responseData = null;
      }

      if (!appsScriptResponse.ok || responseData?.ok !== true) {
        console.error(
          `Errore Apps Script (${appsScriptResponse.status}):`,
          responseText
        );
        res.status(500).json({
          error:
            'Non è stato possibile inviare la candidatura in questo momento. Riprova tra qualche istante.',
        });
        return;
      }
    } catch (err) {
      console.error('Errore di rete durante la chiamata a Apps Script:', err);
      res.status(500).json({
        error:
          'Errore temporaneo durante l’invio della candidatura. Verifica e riprova tra qualche istante.',
      });
      return;
    }

    res.status(201).json({
      referenceCode,
      submittedAt,
      companyName,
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
