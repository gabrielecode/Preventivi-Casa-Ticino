import { randomInt } from 'node:crypto';
import { SERVICE_OPTIONS } from '../src/data/landingData.ts';
import { isValidPhone, normalizeSwissPhone } from '../src/utils/phone.ts';

interface VercelRequest {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}

interface VercelResponse {
  setHeader(name: string, value: string): VercelResponse;
  status(code: number): VercelResponse;
  json(payload: unknown): void;
}

interface QuoteRequestPayload {
  serviceType: string;
  fullName: string;
  phone: string;
  cityZip: string;
  email?: string;
  notes?: string;
  privacyAccepted: boolean;
  contact_ref_2?: string;
  startedAt?: number;
}

const VALID_SERVICES = new Set<string>(SERVICE_OPTIONS);

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitMap = new Map<string, number[]>();

function getClientIp(req: VercelRequest): string {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim().length > 0) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0 && forwarded[0].trim().length > 0) {
    return forwarded[0].split(',')[0].trim();
  }
  const realIp = req.headers?.['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim().length > 0) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip: string, nowMs: number): boolean {
  if (rateLimitMap.size > 1000) {
    for (const [key, timestamps] of rateLimitMap.entries()) {
      const valid = timestamps.filter((ts) => nowMs - ts < RATE_LIMIT_WINDOW_MS);
      if (valid.length === 0) {
        rateLimitMap.delete(key);
      } else {
        rateLimitMap.set(key, valid);
      }
    }
  }

  const timestamps = rateLimitMap.get(ip) ?? [];
  const recent = timestamps.filter((ts) => nowMs - ts < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitMap.set(ip, recent);
    return true;
  }

  recent.push(nowMs);
  rateLimitMap.set(ip, recent);
  return false;
}

function generateReferenceCode(now: Date): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += alphabet[randomInt(0, alphabet.length)];
  }
  return `TI-${year}${month}${day}-${suffix}`;
}

function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw);
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Metodo non consentito.' });
    return;
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp, Date.now())) {
    res.setHeader('Retry-After', String(Math.ceil(RATE_LIMIT_WINDOW_MS / 1000)));
    res.status(429).json({
      error: 'Hai inviato troppe richieste in pochi minuti. Attendi qualche minuto prima di riprovare.',
    });
    return;
  }

  let parsedBody: unknown = req.body;
  if (typeof parsedBody === 'string') {
    try {
      parsedBody = JSON.parse(parsedBody);
    } catch {
      parsedBody = undefined;
    }
  }

  const body =
    parsedBody && typeof parsedBody === 'object' && !Array.isArray(parsedBody)
      ? (parsedBody as Partial<QuoteRequestPayload>)
      : undefined;

  if (!body) {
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
  const startedAt =
    typeof body.startedAt === 'number' && Number.isFinite(body.startedAt)
      ? body.startedAt
      : undefined;

  const spamReasons: string[] = [];
  if (contactRef2.length > 0) {
    spamReasons.push('honeypot_filled');
  }
  if (startedAt !== undefined && Date.now() - startedAt < 3000) {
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
        fullName,
        phone,
        cityZip,
        email,
        notes,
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
}
