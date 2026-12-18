import { isValidPhone, normalizeSwissPhone } from '../src/utils/phone.ts';
import {
  RATE_LIMIT_WINDOW_MS,
  getClientIp,
  isRateLimited,
  generateReferenceCode,
  normalizeOptionalWebsite,
  sanitizeForSheet,
} from './_lib/shared.ts';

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
      ? (parsedBody as Partial<InstallerRequestPayload>)
      : undefined;

  if (!body) {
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

  // Honeypot & timing check: respond 201 silently without sending or storing anything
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
}
