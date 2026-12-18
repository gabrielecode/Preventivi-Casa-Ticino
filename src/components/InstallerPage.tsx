import { useState, useEffect, useRef, useId } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  Check,
  MapPin,
  ShieldCheck,
  PhoneCall,
  Briefcase,
  RotateCcw,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { isValidPhone, normalizeSwissPhone } from '../utils/phone';

interface InstallerPageProps {
  onNavigate: (path: string) => void;
  onOpenPrivacy: () => void;
}

interface InstallerFormFields {
  companyName: string;
  contactName: string;
  phone: string;
  zones: string;
  services: string;
  website: string;
  privacyAccepted: boolean;
  contact_ref_2: string;
}

interface InstallerSubmissionResult {
  referenceCode: string;
  companyName: string;
}

const EMAIL_BODY = [
  'Buongiorno,',
  'vorremmo candidarci come installatori partner in Canton Ticino.',
  '',
  'Azienda: ',
  'Referente: ',
  'Telefono: ',
  'Zone (Lugano/Bellinzona/Locarno/Mendrisio/Chiasso): ',
  'Servizi offerti: ',
  'Sito web: ',
].join('\n');

const MAILTO_HREF = `mailto:info@sititicino.ch?subject=Candidatura%20installatore&body=${encodeURIComponent(
  EMAIL_BODY
)}`;

const ADVANTAGES = [
  {
    icon: MapPin,
    title: 'Richieste mirate in Ticino',
    description:
      'Ricevi solo contatti di privati e aziende nelle tue zone operative effettive tra Lugano, Bellinzona, Locarno, Mendrisio e Chiasso.',
  },
  {
    icon: PhoneCall,
    title: 'Contatto diretto per il sopralluogo',
    description:
      'Ogni richiesta include tipologia di intervento, comune e recapito telefonico, così puoi fissare subito il rilievo misure senza intermediari.',
  },
  {
    icon: ShieldCheck,
    title: 'Collaborazione chiara e flessibile',
    description:
      'Nessun abbonamento fisso né vincoli rigidi: concordi in anticipo i servizi che desideri coprire e la tua disponibilità sul territorio.',
  },
];

const REQUIREMENTS = [
  {
    label: 'Azienda',
    detail: 'Ragione sociale, sede operativa e anni di attività nel settore serramenti o protezioni solari.',
  },
  {
    label: 'Zone coperte',
    detail: 'Comuni o distretti serviti in Canton Ticino (Lugano, Bellinzona, Locarno, Mendrisio, Chiasso).',
  },
  {
    label: 'Servizi offerti',
    detail: 'Tipologie trattate tra finestre, serramenti, persiane, tende da sole, pergole e posa specializzata.',
  },
  {
    label: 'Telefono',
    detail: 'Recapito diretto del referente commerciale o tecnico per concordare rapidamente i dettagli.',
  },
];

function isValidOptionalWebsite(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) {
    return true;
  }
  if (/\s/.test(trimmed)) {
    return false;
  }
  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('data:') ||
    lower.startsWith('vbscript:') ||
    lower.startsWith('file:')
  ) {
    return false;
  }
  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : trimmed.includes('://')
      ? ''
      : `https://${trimmed}`;
  if (!candidate) {
    return false;
  }
  try {
    const parsed = new URL(candidate);
    return (
      (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
      parsed.hostname.includes('.') &&
      !parsed.username &&
      !parsed.password
    );
  } catch {
    return false;
  }
}

function validateInstallerFields(fields: InstallerFormFields): Record<string, string> {
  const errors: Record<string, string> = {};
  if (fields.companyName.trim().length < 2) {
    errors.companyName = 'Inserisci la ragione sociale o il nome dell’azienda.';
  }
  if (fields.contactName.trim().length < 2) {
    errors.contactName = 'Inserisci il nome del referente (almeno 2 caratteri).';
  }
  if (!isValidPhone(fields.phone)) {
    errors.phone =
      'Inserisci un numero telefonico valido (es. +41 79 123 45 67 oppure 091 123 45 67).';
  }
  if (fields.zones.trim().length < 2) {
    errors.zones = 'Indica le zone o i distretti coperti in Canton Ticino.';
  }
  if (fields.services.trim().length < 2) {
    errors.services = 'Indica i servizi offerti (es. finestre, tende da sole, pergole).';
  }
  if (!isValidOptionalWebsite(fields.website)) {
    errors.website =
      'Inserisci un indirizzo web valido (es. https://www.azienda.ch) oppure lascia il campo vuoto.';
  }
  if (!fields.privacyAccepted) {
    errors.privacyAccepted =
      'Spunta la casella per autorizzare il trattamento dei dati ai fini della candidatura.';
  }
  return errors;
}

export function InstallerPage({ onNavigate, onOpenPrivacy }: InstallerPageProps) {
  const prefersReduced = useReducedMotion();
  const formUid = useId();
  const companyInputRef = useRef<HTMLInputElement>(null);
  const contactInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const zonesInputRef = useRef<HTMLInputElement>(null);
  const servicesInputRef = useRef<HTMLInputElement>(null);
  const websiteInputRef = useRef<HTMLInputElement>(null);
  const privacyInputRef = useRef<HTMLInputElement>(null);
  const startedAtRef = useRef<number | null>(null);
  const shakeTimeoutRef = useRef<number | null>(null);

  const [fields, setFields] = useState<InstallerFormFields>({
    companyName: '',
    contactName: '',
    phone: '',
    zones: '',
    services: '',
    website: '',
    privacyAccepted: false,
    contact_ref_2: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [submitted, setSubmitted] = useState<InstallerSubmissionResult | null>(null);

  useEffect(() => {
    return () => {
      if (shakeTimeoutRef.current !== null) {
        window.clearTimeout(shakeTimeoutRef.current);
      }
    };
  }, []);

  const triggerShake = () => {
    if (shakeTimeoutRef.current !== null) {
      window.clearTimeout(shakeTimeoutRef.current);
    }
    setIsShaking(false);
    requestAnimationFrame(() => {
      setIsShaking(true);
      shakeTimeoutRef.current = window.setTimeout(() => {
        setIsShaking(false);
        shakeTimeoutRef.current = null;
      }, 500);
    });
  };

  const focusFirstError = (errors: Record<string, string>) => {
    if (errors.companyName) {
      companyInputRef.current?.focus();
    } else if (errors.contactName) {
      contactInputRef.current?.focus();
    } else if (errors.phone) {
      phoneInputRef.current?.focus();
    } else if (errors.zones) {
      zonesInputRef.current?.focus();
    } else if (errors.services) {
      servicesInputRef.current?.focus();
    } else if (errors.website) {
      websiteInputRef.current?.focus();
    } else if (errors.privacyAccepted) {
      privacyInputRef.current?.focus();
    }
  };

  const scrollToInstallerForm = () => {
    const el = document.getElementById('candidatura-installatore');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    window.setTimeout(() => {
      if (!submitted) {
        companyInputRef.current?.focus();
      }
    }, 320);
  };

  const updateField = <K extends keyof InstallerFormFields>(
    key: K,
    value: InstallerFormFields[K]
  ) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (serverError) {
      setServerError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors = validateInstallerFields(fields);

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      triggerShake();
      focusFirstError(errors);
      return;
    }

    setIsSubmitting(true);
    setServerError(null);

    try {
      const response = await fetch('/api/installatori', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName: fields.companyName.trim(),
          contactName: fields.contactName.trim(),
          phone: normalizeSwissPhone(fields.phone),
          zones: fields.zones.trim(),
          services: fields.services.trim(),
          website: fields.website.trim(),
          privacyAccepted: fields.privacyAccepted,
          contact_ref_2: fields.contact_ref_2,
          elapsedMs: startedAtRef.current === null ? 0 : Date.now() - startedAtRef.current,
        }),
      });

      let data: {
        error?: string;
        fieldErrors?: Record<string, string>;
        referenceCode?: string;
        companyName?: string;
      };
      try {
        data = (await response.json()) as typeof data;
      } catch {
        setServerError('Il server ha risposto in modo inatteso. Riprova tra qualche istante.');
        triggerShake();
        return;
      }

      if (!response.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
          focusFirstError(data.fieldErrors);
        }
        setServerError(
          data.error ||
            'Invio non riuscito. Controlla i dati inseriti e riprova tra qualche istante.'
        );
        triggerShake();
        return;
      }

      setSubmitted({
        referenceCode: data.referenceCode || 'TI-PARTNER',
        companyName: data.companyName || fields.companyName.trim(),
      });
    } catch {
      setServerError(
        'Connessione non riuscita con il server. Verifica la rete e invia nuovamente la candidatura.'
      );
      triggerShake();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setFieldErrors({});
    setServerError(null);
    startedAtRef.current = null;
    setFields({
      companyName: '',
      contactName: '',
      phone: '',
      zones: '',
      services: '',
      website: '',
      privacyAccepted: false,
      contact_ref_2: '',
    });
  };

  return (
    <article className="mx-auto max-w-[1040px] px-4 py-8 sm:px-6 sm:py-14">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[14px]">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex min-h-[40px] items-center gap-1.5 font-bold text-[#1a190e] underline underline-offset-[3px] hover:text-[#6a6961]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>Home Preventivi Ticino</span>
        </a>
        <span aria-hidden="true" className="text-[#6a6961]">/</span>
        <span className="font-semibold text-[#6a6961]">Per installatori</span>
      </nav>

      {/* Hero breve */}
      <header className="mt-5 sm:mt-6 rounded-[6px] bg-[#312e1e] p-6 text-[#fefdfc] sm:p-10">
        <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#ffde3c]">
          <Briefcase className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>Partnership per artigiani e aziende in Canton Ticino</span>
        </div>

        <h1 className="mt-3 max-w-[22ch] text-balance text-[26px] min-[390px]:text-[30px] font-extrabold leading-[1.15] tracking-[-0.015em] sm:text-[40px]">
          Ricevi richieste di preventivo qualificate in Ticino
        </h1>

        <p className="mt-4 max-w-[64ch] text-[15.5px] sm:text-[16.5px] leading-[1.72] text-[#fefdfc]/92">
          Collabora con Preventivi Casa Ticino per ricevere richieste reali da proprietari di casa,
          amministratori e imprese edili che cercano installatori locali di finestre, serramenti,
          persiane, tende da sole e pergole.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={scrollToInstallerForm}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#ffde3c] px-5 py-2.5 text-[14px] sm:text-[15px] font-bold text-[#1a190e] transition-colors duration-150 hover:bg-[#f2cf2a] whitespace-nowrap cursor-pointer"
          >
            <span>Candidati come partner</span>
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          </button>
          <p className="text-[13px] text-[#fefdfc]/80">
            Riscontro diretto via e-mail o telefono entro 1–2 giorni lavorativi.
          </p>
        </div>
      </header>

      {/* 3 vantaggi */}
      <section className="mt-10 sm:mt-12" aria-labelledby="vantaggi-installatori-heading">
        <div className="max-w-[70ch]">
          <p className="text-[12px] font-bold text-[#6a6961]">Perché collaborare con noi</p>
          <h2
            id="vantaggi-installatori-heading"
            className="mt-1 text-balance text-[24px] font-extrabold leading-[1.2] text-[#1a190e] sm:text-[30px]"
          >
            Tre vantaggi concreti per la tua azienda
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {ADVANTAGES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-[6px] border border-[#ccc094]/60 bg-[#f5f5f5] p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#312e1e] text-[#ffde3c]">
                  <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-[18.5px] font-bold leading-[1.3] text-[#1a190e]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.66] text-[#312e1e]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Elenco requisiti per candidarsi */}
      <section className="mt-10 sm:mt-12" aria-labelledby="requisiti-candidatura-heading">
        <div className="rounded-[6px] border border-[#ccc094]/60 bg-white p-6 sm:p-8">
          <p className="text-[13px] font-bold tracking-[0.02em] text-[#6a6961]">Candidatura semplice</p>
          <h2
            id="requisiti-candidatura-heading"
            className="mt-1.5 text-balance text-[24px] font-extrabold leading-[1.2] text-[#1a190e] sm:text-[28px]"
          >
            Cosa serve per candidarsi
          </h2>
          <p className="mt-2.5 max-w-[64ch] text-[15.5px] leading-[1.68] text-[#312e1e]">
            Compila il modulo rapido qui sotto con questi quattro dati essenziali per valutare la
            copertura nella tua area.
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {REQUIREMENTS.map((req) => (
              <li
                key={req.label}
                className="flex items-start gap-3 rounded-[6px] border border-[#ccc094]/40 bg-[#f5f5f5] p-4.5"
              >
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-[#1a190e]"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[15.5px] font-bold text-[#1a190e]">{req.label}</p>
                  <p className="mt-1 text-[14.5px] leading-[1.6] text-[#312e1e]">{req.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Modulo di candidatura installatori */}
      <section
        id="candidatura-installatore"
        aria-labelledby="modulo-installatore-heading"
        className="mt-10 rounded-[6px] bg-[#312e1e] p-5 text-[#fefdfc] sm:p-8"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-bold tracking-[0.02em] text-[#ffde3c]">
              Candidatura partner Ticino
            </p>
            <h2
              id="modulo-installatore-heading"
              className="mt-1.5 text-[22px] sm:text-[26px] font-extrabold leading-[1.2] text-[#fefdfc]"
            >
              Pronto a ricevere nuove richieste nella tua zona?
            </h2>
            <p className="mt-3.5 max-w-[46ch] text-[15px] leading-[1.68] text-[#fefdfc]/90">
              Invia i dati della tua azienda: il nostro team verifica le zone e ti ricontatta entro
              1–2 giorni lavorativi per concordare i dettagli della collaborazione.
            </p>
            <p className="mt-4 text-[13.5px] leading-[1.6] text-[#fefdfc]/85">
              Preferisci scrivere direttamente? Invia un’e-mail a{' '}
              <a
                href={MAILTO_HREF}
                className="font-semibold text-[#ffde3c] underline underline-offset-[3px] hover:text-[#fefdfc]"
              >
                info@sititicino.ch
              </a>
              .
            </p>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <motion.div
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
                animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
                className="rounded-[6px] bg-[#fefdfc] p-6 sm:p-8 text-[#1a190e] shadow-[0_8px_28px_rgba(26,25,14,0.22)]"
                role="status"
                aria-live="polite"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[4px] bg-[#ffde3c]">
                  <Check className="h-6 w-6 text-[#1a190e]" strokeWidth={2.5} aria-hidden="true" />
                </div>
                <p className="text-[13px] font-semibold tracking-[0.01em] text-[#6a6961]">
                  Candidatura registrata · Rif.{' '}
                  <span className="tabular-nums">{submitted.referenceCode}</span>
                </p>
                <h3 className="mt-1.5 text-[22px] sm:text-[24px] font-extrabold leading-[1.2] text-[#1a190e]">
                  Richiesta di partnership ricevuta
                </h3>
                <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.65] text-[#312e1e]">
                  Grazie! Abbiamo registrato la candidatura per{' '}
                  <strong className="font-bold">{submitted.companyName}</strong>. Ti
                  ricontatteremo al numero indicato entro 1–2 giorni lavorativi.
                </p>
                <div className="mt-6 border-t border-[#ccc094]/50 pt-5">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex h-[48px] items-center gap-2 rounded-[4px] border border-[#ccc094] bg-transparent px-4 text-[14px] font-semibold text-[#1a190e] transition-colors duration-200 hover:bg-[#f5f5f5] cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    <span>Invia un’altra candidatura</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                onFocus={() => {
                  if (startedAtRef.current === null) {
                    startedAtRef.current = Date.now();
                  }
                }}
                noValidate
                className={`relative rounded-[6px] bg-[#fefdfc] p-5 sm:p-7 text-[#1a190e] shadow-[0_12px_32px_rgba(26,25,14,0.28)] ${
                  isShaking ? 'animate-form-shake' : ''
                }`}
              >
                {serverError && (
                  <div
                    role="alert"
                    className="mb-4 flex items-start gap-2.5 rounded-[4px] bg-[#cc0000] px-3.5 py-2.5 text-[13px] font-semibold text-white"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{serverError}</span>
                  </div>
                )}

                <div className="space-y-3.5">
                  {/* Honeypot anti-spam */}
                  <div aria-hidden="true" className="absolute left-[-9999px]">
                    <label htmlFor={`${formUid}-contact_ref_2`}>Riferimento contatto</label>
                    <input
                      id={`${formUid}-contact_ref_2`}
                      name="contact_ref_2"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={fields.contact_ref_2}
                      onChange={(e) => updateField('contact_ref_2', e.target.value)}
                    />
                  </div>

                  {/* Azienda e Referente */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`${formUid}-companyName`}
                        className="mb-1 block text-[13px] font-bold text-[#1a190e]"
                      >
                        Azienda *
                      </label>
                      <input
                        ref={companyInputRef}
                        id={`${formUid}-companyName`}
                        name="companyName"
                        type="text"
                        autoComplete="organization"
                        placeholder="Es. Serramenti Ticino SA"
                        value={fields.companyName}
                        onChange={(e) => updateField('companyName', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.companyName)}
                        aria-describedby={
                          fieldErrors.companyName ? `${formUid}-companyName-error` : undefined
                        }
                        className={`h-[48px] w-full rounded-[4px] border bg-white px-3.5 text-[16px] sm:text-[15px] text-[#1a190e] placeholder:text-[#6a6961] transition-colors duration-150 focus:border-[#1a190e] ${
                          fieldErrors.companyName ? 'border-[#cc0000]' : 'border-[#ccc094]'
                        }`}
                      />
                      {fieldErrors.companyName && (
                        <p
                          id={`${formUid}-companyName-error`}
                          className="mt-1 text-[12px] font-semibold text-[#cc0000]"
                        >
                          {fieldErrors.companyName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor={`${formUid}-contactName`}
                        className="mb-1 block text-[13px] font-bold text-[#1a190e]"
                      >
                        Referente *
                      </label>
                      <input
                        ref={contactInputRef}
                        id={`${formUid}-contactName`}
                        name="contactName"
                        type="text"
                        autoComplete="name"
                        placeholder="Es. Luca Rossi"
                        value={fields.contactName}
                        onChange={(e) => updateField('contactName', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.contactName)}
                        aria-describedby={
                          fieldErrors.contactName ? `${formUid}-contactName-error` : undefined
                        }
                        className={`h-[48px] w-full rounded-[4px] border bg-white px-3.5 text-[16px] sm:text-[15px] text-[#1a190e] placeholder:text-[#6a6961] transition-colors duration-150 focus:border-[#1a190e] ${
                          fieldErrors.contactName ? 'border-[#cc0000]' : 'border-[#ccc094]'
                        }`}
                      />
                      {fieldErrors.contactName && (
                        <p
                          id={`${formUid}-contactName-error`}
                          className="mt-1 text-[12px] font-semibold text-[#cc0000]"
                        >
                          {fieldErrors.contactName}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Telefono e Zone */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`${formUid}-phone`}
                        className="mb-1 block text-[13px] font-bold text-[#1a190e]"
                      >
                        Telefono *
                      </label>
                      <input
                        ref={phoneInputRef}
                        id={`${formUid}-phone`}
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+41 79 000 00 00"
                        value={fields.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.phone)}
                        aria-describedby={fieldErrors.phone ? `${formUid}-phone-error` : undefined}
                        className={`h-[48px] w-full rounded-[4px] border bg-white px-3.5 text-[16px] sm:text-[15px] text-[#1a190e] placeholder:text-[#6a6961] transition-colors duration-150 focus:border-[#1a190e] ${
                          fieldErrors.phone ? 'border-[#cc0000]' : 'border-[#ccc094]'
                        }`}
                      />
                      {fieldErrors.phone && (
                        <p
                          id={`${formUid}-phone-error`}
                          className="mt-1 text-[12px] font-semibold text-[#cc0000]"
                        >
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor={`${formUid}-zones`}
                        className="mb-1 block text-[13px] font-bold text-[#1a190e]"
                      >
                        Zone coperte *
                      </label>
                      <input
                        ref={zonesInputRef}
                        id={`${formUid}-zones`}
                        name="zones"
                        type="text"
                        placeholder="Es. Lugano, Mendrisio, Bellinzona"
                        value={fields.zones}
                        onChange={(e) => updateField('zones', e.target.value)}
                        aria-invalid={Boolean(fieldErrors.zones)}
                        aria-describedby={fieldErrors.zones ? `${formUid}-zones-error` : undefined}
                        className={`h-[48px] w-full rounded-[4px] border bg-white px-3.5 text-[16px] sm:text-[15px] text-[#1a190e] placeholder:text-[#6a6961] transition-colors duration-150 focus:border-[#1a190e] ${
                          fieldErrors.zones ? 'border-[#cc0000]' : 'border-[#ccc094]'
                        }`}
                      />
                      {fieldErrors.zones && (
                        <p
                          id={`${formUid}-zones-error`}
                          className="mt-1 text-[12px] font-semibold text-[#cc0000]"
                        >
                          {fieldErrors.zones}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Servizi */}
                  <div>
                    <label
                      htmlFor={`${formUid}-services`}
                      className="mb-1 block text-[13px] font-bold text-[#1a190e]"
                    >
                      Servizi offerti *
                    </label>
                    <input
                      ref={servicesInputRef}
                      id={`${formUid}-services`}
                      name="services"
                      type="text"
                      placeholder="Es. Finestre, lamelle, tende da sole, pergole"
                      value={fields.services}
                      onChange={(e) => updateField('services', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.services)}
                      aria-describedby={
                        fieldErrors.services ? `${formUid}-services-error` : undefined
                      }
                      className={`h-[48px] w-full rounded-[4px] border bg-white px-3.5 text-[16px] sm:text-[15px] text-[#1a190e] placeholder:text-[#6a6961] transition-colors duration-150 focus:border-[#1a190e] ${
                        fieldErrors.services ? 'border-[#cc0000]' : 'border-[#ccc094]'
                      }`}
                    />
                    {fieldErrors.services && (
                      <p
                        id={`${formUid}-services-error`}
                        className="mt-1 text-[12px] font-semibold text-[#cc0000]"
                      >
                        {fieldErrors.services}
                      </p>
                    )}
                  </div>

                  {/* Sito web facoltativo */}
                  <div>
                    <label
                      htmlFor={`${formUid}-website`}
                      className="mb-1 block text-[13px] font-bold text-[#1a190e]"
                    >
                      Sito web <span className="font-normal text-[#6a6961]">(facoltativo)</span>
                    </label>
                    <input
                      ref={websiteInputRef}
                      id={`${formUid}-website`}
                      name="website"
                      type="url"
                      autoComplete="url"
                      placeholder="https://www.azienda.ch"
                      value={fields.website}
                      onChange={(e) => updateField('website', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.website)}
                      aria-describedby={
                        fieldErrors.website ? `${formUid}-website-error` : undefined
                      }
                      className={`h-[48px] w-full rounded-[4px] border bg-white px-3.5 text-[16px] sm:text-[15px] text-[#1a190e] placeholder:text-[#6a6961] transition-colors duration-150 focus:border-[#1a190e] ${
                        fieldErrors.website ? 'border-[#cc0000]' : 'border-[#ccc094]'
                      }`}
                    />
                    {fieldErrors.website && (
                      <p
                        id={`${formUid}-website-error`}
                        className="mt-1 text-[12px] font-semibold text-[#cc0000]"
                      >
                        {fieldErrors.website}
                      </p>
                    )}
                  </div>

                  {/* Consenso privacy */}
                  <div>
                    <label className="flex cursor-pointer items-start gap-2.5 text-[13px] leading-[1.5] text-[#312e1e]">
                      <input
                        ref={privacyInputRef}
                        type="checkbox"
                        name="privacyAccepted"
                        checked={fields.privacyAccepted}
                        onChange={(e) => updateField('privacyAccepted', e.target.checked)}
                        aria-invalid={Boolean(fieldErrors.privacyAccepted)}
                        aria-describedby={
                          fieldErrors.privacyAccepted
                            ? `${formUid}-privacyAccepted-error`
                            : undefined
                        }
                        className="mt-0.5 h-[18px] w-[18px] shrink-0 rounded-[3px] border border-[#ccc094] accent-[#1a190e] cursor-pointer"
                      />
                      <span>
                        Acconsento al trattamento dei dati aziendali per valutare la candidatura di
                        partnership (vedi{' '}
                        <button
                          type="button"
                          onClick={onOpenPrivacy}
                          className="font-bold text-[#1a190e] underline underline-offset-[3px] hover:text-[#6a6961] cursor-pointer"
                        >
                          informativa sulla privacy
                        </button>
                        ). *
                      </span>
                    </label>
                    {fieldErrors.privacyAccepted && (
                      <p
                        id={`${formUid}-privacyAccepted-error`}
                        className="mt-1 text-[12px] font-semibold text-[#cc0000]"
                      >
                        {fieldErrors.privacyAccepted}
                      </p>
                    )}
                  </div>
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={prefersReduced || isSubmitting ? undefined : { y: -1 }}
                  whileTap={prefersReduced || isSubmitting ? undefined : { scale: 0.97 }}
                  transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
                  className="group mt-5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[4px] bg-[#ffde3c] px-4 py-3 text-center text-[15px] sm:text-[16px] font-bold leading-snug text-[#1a190e] shadow-[0_2px_6px_rgba(26,25,14,0.14)] transition-colors duration-200 hover:bg-[#f2cf2a] hover:shadow-[0_6px_14px_rgba(26,25,14,0.18)] disabled:opacity-60 cursor-pointer"
                >
                  <span>{isSubmitting ? 'Invio candidatura in corso...' : 'Invia candidatura partner'}</span>
                  {!isSubmitting && (
                    <ArrowRight
                      className="h-5 w-5 transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-1"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  )}
                </motion.button>
              </form>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
