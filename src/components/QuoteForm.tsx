import { useState, useEffect, useRef, useId } from 'react';
import { ArrowRight, Check, AlertCircle, RotateCcw } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SERVICE_OPTIONS, type ServiceOptionId } from '../data/landingData';
import { isValidPhone, normalizeSwissPhone } from '../utils/phone';

interface QuoteFormProps {
  selectedService: ServiceOptionId;
  onServiceChange: (service: ServiceOptionId) => void;
  prefillCity?: string;
  cityTrigger?: number;
  focusTrigger: number;
  phoneFocusTrigger: number;
  onOpenPrivacy: () => void;
}

interface FormFields {
  serviceType: ServiceOptionId;
  fullName: string;
  phone: string;
  cityZip: string;
  email: string;
  notes: string;
  privacyAccepted: boolean;
  contact_ref_2: string;
}

interface SubmissionResult {
  referenceCode: string;
  serviceType: string;
  cityZip: string;
}

function validateClientFields(fields: FormFields): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!SERVICE_OPTIONS.includes(fields.serviceType)) {
    errors.serviceType = 'Seleziona il tipo di intervento desiderato dall’elenco.';
  }
  if (fields.fullName.trim().length < 2) {
    errors.fullName = 'Inserisci nome e cognome (almeno 2 caratteri).';
  }
  if (!isValidPhone(fields.phone)) {
    errors.phone =
      'Inserisci un numero telefonico valido (es. +41 79 123 45 67 oppure 091 123 45 67).';
  }
  if (fields.cityZip.trim().length < 3) {
    errors.cityZip = 'Indica il Comune o il NPA in Ticino (es. 6900 Lugano).';
  }
  if (fields.email.trim().length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim())) {
    errors.email =
      'Formato e-mail non valido: verifica la chiocciola e il dominio, oppure lascia il campo vuoto.';
  }
  if (!fields.privacyAccepted) {
    errors.privacyAccepted =
      'Spunta la casella per autorizzare il trattamento dei dati ai fini del preventivo.';
  }
  return errors;
}

export function QuoteForm({
  selectedService,
  onServiceChange,
  prefillCity,
  cityTrigger = 0,
  focusTrigger,
  phoneFocusTrigger,
  onOpenPrivacy,
}: QuoteFormProps) {
  const prefersReduced = useReducedMotion();
  const formUid = useId();
  const serviceTypeRef = useRef<HTMLSelectElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const cityZipInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const privacyInputRef = useRef<HTMLInputElement>(null);
  const startedAtRef = useRef<number | null>(null);
  const shakeTimeoutRef = useRef<number | null>(null);

  const [fields, setFields] = useState<FormFields>({
    serviceType: selectedService,
    fullName: '',
    phone: '',
    cityZip: prefillCity || '',
    email: '',
    notes: '',
    privacyAccepted: false,
    contact_ref_2: '',
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [submitted, setSubmitted] = useState<SubmissionResult | null>(null);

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
    if (errors.serviceType) {
      serviceTypeRef.current?.focus();
    } else if (errors.fullName) {
      nameInputRef.current?.focus();
    } else if (errors.phone) {
      phoneInputRef.current?.focus();
    } else if (errors.cityZip) {
      cityZipInputRef.current?.focus();
    } else if (errors.email) {
      emailInputRef.current?.focus();
    } else if (errors.privacyAccepted) {
      privacyInputRef.current?.focus();
    }
  };

  useEffect(() => {
    setFields((prev) => ({ ...prev, serviceType: selectedService }));
  }, [selectedService]);

  useEffect(() => {
    if (cityTrigger > 0 && prefillCity) {
      setFields((prev) => ({ ...prev, cityZip: prefillCity }));
    }
  }, [cityTrigger, prefillCity]);

  useEffect(() => {
    if (focusTrigger > 0 && !submitted) {
      nameInputRef.current?.focus();
    }
  }, [focusTrigger, submitted]);

  useEffect(() => {
    if (phoneFocusTrigger > 0 && !submitted) {
      phoneInputRef.current?.focus();
    }
  }, [phoneFocusTrigger, submitted]);

  const updateField = <K extends keyof FormFields>(key: K, value: FormFields[K]) => {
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
    const errors = validateClientFields(fields);

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      triggerShake();
      focusFirstError(errors);
      return;
    }

    setIsSubmitting(true);
    setServerError(null);

    try {
      const response = await fetch('/api/preventivi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceType: fields.serviceType,
          fullName: fields.fullName.trim(),
          phone: normalizeSwissPhone(fields.phone),
          cityZip: fields.cityZip.trim(),
          email: fields.email.trim(),
          notes: fields.notes.trim(),
          privacyAccepted: fields.privacyAccepted,
          contact_ref_2: fields.contact_ref_2,
          elapsedMs: startedAtRef.current === null ? 0 : Date.now() - startedAtRef.current,
        }),
      });

      let data: {
        error?: string;
        fieldErrors?: Record<string, string>;
        referenceCode?: string;
        serviceType?: string;
        cityZip?: string;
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
        referenceCode: data.referenceCode || 'TI-2026',
        serviceType: data.serviceType || fields.serviceType,
        cityZip: data.cityZip || fields.cityZip,
      });
    } catch {
      setServerError(
        'Connessione non riuscita con il server. Verifica la rete e invia nuovamente il modulo.'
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
      serviceType: selectedService,
      fullName: '',
      phone: '',
      cityZip: '',
      email: '',
      notes: '',
      privacyAccepted: false,
      contact_ref_2: '',
    });
  };

  if (submitted) {
    return (
      <motion.div
        id="modulo-preventivo"
        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
        animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
        className="rounded-[6px] bg-[#fefdfc] p-6 sm:p-8 text-[#1a190e] shadow-[0_8px_28px_rgba(26,25,14,0.22)]"
        role="status"
        aria-live="polite"
      >
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[4px] bg-[#ffde3c]">
          <motion.svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-6 w-6 text-[#1a190e]"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <motion.path
              d="M5 13l4 4L19 7"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: prefersReduced ? 0.1 : 0.35, delay: 0.1 }}
            />
          </motion.svg>
        </div>

        <p className="text-[13px] font-semibold tracking-[0.01em] text-[#6a6961]">
          Richiesta registrata · Rif. <span className="tabular-nums">{submitted.referenceCode}</span>
        </p>
        <h2 className="mt-1.5 text-[24px] font-extrabold leading-[1.2] text-[#1a190e]">
          Richiesta di preventivo ricevuta
        </h2>
        <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.65] text-[#312e1e]">
          La tua richiesta per <strong className="font-bold">{submitted.serviceType}</strong> viene
          inoltrata a un installatore partner della tua zona (
          <strong className="font-bold">{submitted.cityZip}</strong>), che ti contatterà
          direttamente.
        </p>

        <div className="mt-6 border-t border-[#ccc094]/50 pt-5">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-[48px] items-center gap-2 rounded-[4px] border border-[#ccc094] bg-transparent px-4 text-[14px] font-semibold text-[#1a190e] transition-colors duration-200 hover:bg-[#f5f5f5] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span>Invia un’altra richiesta</span>
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={() => {
        if (startedAtRef.current === null) {
          startedAtRef.current = Date.now();
        }
      }}
      noValidate
      id="modulo-preventivo"
      className={`rounded-[6px] bg-[#fefdfc] p-4 min-[390px]:p-5 sm:p-7 text-[#1a190e] shadow-[0_12px_32px_rgba(26,25,14,0.28)] ${
        isShaking ? 'animate-form-shake' : ''
      }`}
    >
      <div className="mb-4 sm:mb-5 border-b border-[#ccc094]/50 pb-3.5 sm:pb-4">
        <p className="text-[13px] font-semibold tracking-[0.01em] text-[#6a6961]">
          Gratis · Risposta in 1–2 giorni lavorativi · Zero impegno
        </p>
        <h2 className="mt-1 text-[22px] sm:text-[24px] font-extrabold leading-[1.2] tracking-[-0.01em] text-[#1a190e]">
          Ricevi un preventivo gratuito
        </h2>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2.5 rounded-[4px] bg-[#cc0000] px-3.5 py-2.5 text-[13px] font-semibold text-white"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="space-y-3.5">
        {/* Honeypot anti-spam */}
        <div aria-hidden="true" className="absolute left-[-9999px]">
          <label htmlFor="contact_ref_2">Riferimento contatto</label>
          <input
            id="contact_ref_2"
            name="contact_ref_2"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={fields.contact_ref_2}
            onChange={(e) => updateField('contact_ref_2', e.target.value)}
          />
        </div>

        {/* Tipo di servizio */}
        <div>
          <label
            htmlFor="serviceType"
            className="mb-1 block text-[13px] font-bold text-[#1a190e]"
          >
            Tipo di intervento *
          </label>
          <select
            ref={serviceTypeRef}
            id="serviceType"
            name="serviceType"
            value={fields.serviceType}
            onChange={(e) => {
              const val = e.target.value as ServiceOptionId;
              updateField('serviceType', val);
              onServiceChange(val);
            }}
            aria-invalid={Boolean(fieldErrors.serviceType)}
            aria-describedby={fieldErrors.serviceType ? `${formUid}-serviceType-error` : undefined}
            className={`h-[48px] w-full rounded-[4px] border bg-white px-3.5 text-[16px] sm:text-[15px] font-semibold text-[#1a190e] transition-colors duration-150 focus:border-[#1a190e] ${
              fieldErrors.serviceType ? 'border-[#cc0000]' : 'border-[#ccc094]'
            }`}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.serviceType && (
            <p
              id={`${formUid}-serviceType-error`}
              className="mt-1 text-[12px] font-semibold text-[#cc0000]"
            >
              {fieldErrors.serviceType}
            </p>
          )}
        </div>

        {/* Nome e Telefono */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="mb-1 block text-[13px] font-bold text-[#1a190e]">
              Nome e cognome *
            </label>
            <input
              ref={nameInputRef}
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Es. Marco Bernasconi"
              value={fields.fullName}
              onChange={(e) => updateField('fullName', e.target.value)}
              aria-invalid={Boolean(fieldErrors.fullName)}
              aria-describedby={fieldErrors.fullName ? `${formUid}-fullName-error` : undefined}
              className={`h-[48px] w-full rounded-[4px] border bg-white px-3.5 text-[16px] sm:text-[15px] text-[#1a190e] placeholder:text-[#6a6961] transition-colors duration-150 focus:border-[#1a190e] ${
                fieldErrors.fullName ? 'border-[#cc0000]' : 'border-[#ccc094]'
              }`}
            />
            {fieldErrors.fullName && (
              <p
                id={`${formUid}-fullName-error`}
                className="mt-1 text-[12px] font-semibold text-[#cc0000]"
              >
                {fieldErrors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="mb-1 block text-[13px] font-bold text-[#1a190e]">
              Numero di telefono *
            </label>
            <input
              ref={phoneInputRef}
              id="phone"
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
        </div>

        {/* Comune/NPA e Email opzionale */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor="cityZip" className="mb-1 block text-[13px] font-bold text-[#1a190e]">
              Comune / NPA (Ticino) *
            </label>
            <input
              ref={cityZipInputRef}
              id="cityZip"
              name="cityZip"
              type="text"
              autoComplete="postal-code"
              placeholder="Es. 6900 Lugano"
              value={fields.cityZip}
              onChange={(e) => updateField('cityZip', e.target.value)}
              aria-invalid={Boolean(fieldErrors.cityZip)}
              aria-describedby={fieldErrors.cityZip ? `${formUid}-cityZip-error` : undefined}
              className={`h-[48px] w-full rounded-[4px] border bg-white px-3.5 text-[16px] sm:text-[15px] text-[#1a190e] placeholder:text-[#6a6961] transition-colors duration-150 focus:border-[#1a190e] ${
                fieldErrors.cityZip ? 'border-[#cc0000]' : 'border-[#ccc094]'
              }`}
            />
            {fieldErrors.cityZip && (
              <p
                id={`${formUid}-cityZip-error`}
                className="mt-1 text-[12px] font-semibold text-[#cc0000]"
              >
                {fieldErrors.cityZip}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-[13px] font-bold text-[#1a190e]">
              E-mail <span className="font-normal text-[#6a6961]">(facoltativa)</span>
            </label>
            <input
              ref={emailInputRef}
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="nome@esempio.ch"
              value={fields.email}
              onChange={(e) => updateField('email', e.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? `${formUid}-email-error` : undefined}
              className={`h-[48px] w-full rounded-[4px] border bg-white px-3.5 text-[16px] sm:text-[15px] text-[#1a190e] placeholder:text-[#6a6961] transition-colors duration-150 focus:border-[#1a190e] ${
                fieldErrors.email ? 'border-[#cc0000]' : 'border-[#ccc094]'
              }`}
            />
            {fieldErrors.email && (
              <p
                id={`${formUid}-email-error`}
                className="mt-1 text-[12px] font-semibold text-[#cc0000]"
              >
                {fieldErrors.email}
              </p>
            )}
          </div>
        </div>

        {/* Note */}
        <div>
          <label htmlFor="notes" className="mb-1 block text-[13px] font-bold text-[#1a190e]">
            Note sul progetto <span className="font-normal text-[#6a6961]">(facoltative)</span>
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={2}
            placeholder="Es. 6 finestre primo piano, oppure pergola addossata circa 4x3 m..."
            value={fields.notes}
            onChange={(e) => updateField('notes', e.target.value)}
            className="w-full rounded-[4px] border border-[#ccc094] bg-white px-3.5 py-2.5 text-[16px] sm:text-[15px] leading-[1.45] text-[#1a190e] placeholder:text-[#6a6961] transition-colors duration-150 focus:border-[#1a190e]"
          />
        </div>

        {/* Privacy consent */}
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
                fieldErrors.privacyAccepted ? `${formUid}-privacyAccepted-error` : undefined
              }
              className="mt-0.5 h-[18px] w-[18px] shrink-0 rounded-[3px] border border-[#ccc094] accent-[#1a190e] cursor-pointer"
            />
            <span>
              Acconsento a inoltrare i miei dati a installatori partner per ricevere un preventivo
              (vedi{' '}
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

      {/* Primary Action Button */}
      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileHover={prefersReduced || isSubmitting ? undefined : { y: -1 }}
        whileTap={prefersReduced || isSubmitting ? undefined : { scale: 0.97 }}
        transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
        className="group mt-5 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-[4px] bg-[#ffde3c] px-4 py-3 text-center text-[15px] sm:px-6 sm:text-[17px] font-bold leading-snug text-[#1a190e] shadow-[0_2px_6px_rgba(26,25,14,0.14)] transition-colors duration-200 hover:bg-[#f2cf2a] hover:shadow-[0_6px_14px_rgba(26,25,14,0.18)] disabled:opacity-60 cursor-pointer"
      >
        <span>{isSubmitting ? 'Invio richiesta in corso...' : 'Richiedi il tuo preventivo gratuito'}</span>
        {!isSubmitting && (
          <ArrowRight
            className="h-5 w-5 transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:translate-x-1"
            strokeWidth={2}
            aria-hidden="true"
          />
        )}
      </motion.button>

      <div className="mt-3 flex items-center justify-center gap-2 text-center text-[12.5px] leading-[1.45] text-[#6a6961]">
        <Check className="h-3.5 w-3.5 shrink-0 text-[#1a190e]" strokeWidth={2.5} aria-hidden="true" />
        <span>100% gratuito e senza impegno · Installatori partner selezionati in Ticino</span>
      </div>
    </form>
  );
}
