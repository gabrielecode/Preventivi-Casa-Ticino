import { useState, useEffect } from 'react';
import { ShieldCheck, SlidersHorizontal, Check, X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

export interface CookieConsentPreferences {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

export const COOKIE_CONSENT_STORAGE_KEY = 'pct_cookie_consent_v1';

export function readStoredCookieConsent(): CookieConsentPreferences | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === 'object' &&
      'essential' in parsed &&
      'analytics' in parsed &&
      'marketing' in parsed
    ) {
      const obj = parsed as Record<string, unknown>;
      if (
        obj.essential === true &&
        typeof obj.analytics === 'boolean' &&
        typeof obj.marketing === 'boolean'
      ) {
        return {
          essential: true,
          analytics: obj.analytics,
          marketing: obj.marketing,
          updatedAt: typeof obj.updatedAt === 'string' ? obj.updatedAt : new Date().toISOString(),
        };
      }
    }
    return null;
  } catch {
    return null;
  }
}

export function saveCookieConsent(prefs: Omit<CookieConsentPreferences, 'updatedAt'>): CookieConsentPreferences {
  const next: CookieConsentPreferences = {
    ...prefs,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent('pct:cookie-consent-updated', { detail: next }));
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
  return next;
}

interface CookieBannerProps {
  open: boolean;
  initialPreferences: CookieConsentPreferences | null;
  canCloseWithoutSaving: boolean;
  onSave: (prefs: CookieConsentPreferences) => void;
  onClose: () => void;
  onOpenPrivacy: () => void;
}

export function CookieBanner({
  open,
  initialPreferences,
  canCloseWithoutSaving,
  onSave,
  onClose,
  onOpenPrivacy,
}: CookieBannerProps) {
  const prefersReduced = useReducedMotion();
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [analytics, setAnalytics] = useState(initialPreferences?.analytics ?? false);
  const [marketing, setMarketing] = useState(initialPreferences?.marketing ?? false);

  useEffect(() => {
    if (open) {
      setAnalytics(initialPreferences?.analytics ?? false);
      setMarketing(initialPreferences?.marketing ?? false);
      setCustomizeOpen(false);
    }
  }, [open, initialPreferences]);

  const handleAcceptAll = () => {
    const saved = saveCookieConsent({
      essential: true,
      analytics: true,
      marketing: true,
    });
    onSave(saved);
  };

  const handleRejectOptional = () => {
    const saved = saveCookieConsent({
      essential: true,
      analytics: false,
      marketing: false,
    });
    onSave(saved);
  };

  const handleSaveCustom = () => {
    const saved = saveCookieConsent({
      essential: true,
      analytics,
      marketing,
    });
    onSave(saved);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-banner-title"
          className="pointer-events-none fixed inset-x-0 bottom-0 z-[45] p-3 sm:p-5"
        >
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
            className="pointer-events-auto mx-auto max-w-[1160px] rounded-[6px] border border-[#ccc094] bg-[#fefdfc] p-5 sm:p-6 text-[#1a190e] shadow-[0_14px_36px_rgba(26,25,14,0.24)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#6a6961]">
                  <ShieldCheck className="h-4 w-4 text-[#1a190e]" strokeWidth={2} aria-hidden="true" />
                  <span>Protezione dei dati · Svizzera (LPD / LTC)</span>
                </div>
                <h2
                  id="cookie-banner-title"
                  className="mt-1 text-[18px] sm:text-[20px] font-extrabold leading-[1.25] text-[#1a190e]"
                >
                  Preferenze sui cookie e sulla privacy
                </h2>
                <p className="mt-1.5 max-w-[84ch] text-[14px] leading-[1.55] text-[#312e1e]">
                  Utilizziamo cookie tecnici strettamente necessari per il corretto funzionamento e
                  la sicurezza del modulo. Solo con il tuo consenso esplicito possiamo attivare
                  strumenti facoltativi di analisi o misurazione. Puoi accettare, rifiutare o
                  personalizzare le categorie in qualsiasi momento (vedi{' '}
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="font-bold text-[#1a190e] underline underline-offset-[3px] hover:text-[#6a6961] cursor-pointer"
                  >
                    informativa sulla privacy
                  </button>
                  ).
                </p>
              </div>

              {canCloseWithoutSaving && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Chiudi preferenze cookie"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[#ccc094] text-[#1a190e] hover:bg-[#f5f5f5] cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </button>
              )}
            </div>

            <AnimatePresence initial={false}>
              {customizeOpen && (
                <motion.div
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
                  className="mt-4 grid grid-cols-1 gap-3 border-t border-[#ccc094]/50 pt-4 md:grid-cols-3"
                >
                  <div className="rounded-[4px] border border-[#ccc094]/60 bg-[#f5f5f5] p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[14px] font-bold text-[#1a190e]">
                        Tecnici necessari
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#312e1e] px-2 py-0.5 text-[11px] font-bold text-[#fefdfc]">
                        <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                        Sempre attivi
                      </span>
                    </div>
                    <p className="mt-1.5 text-[12px] leading-[1.5] text-[#6a6961]">
                      Indispensabili per inviare il modulo in sicurezza e ricordare la tua scelta
                      sui cookie.
                    </p>
                  </div>

                  <label className="flex cursor-pointer flex-col justify-between rounded-[4px] border border-[#ccc094]/60 bg-white p-3.5 transition-colors hover:border-[#1a190e]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[14px] font-bold text-[#1a190e]">
                        Analisi e statistiche
                      </span>
                      <input
                        type="checkbox"
                        checked={analytics}
                        onChange={(e) => setAnalytics(e.target.checked)}
                        className="h-[18px] w-[18px] shrink-0 rounded-[3px] border border-[#ccc094] accent-[#1a190e] cursor-pointer"
                      />
                    </div>
                    <p className="mt-1.5 text-[12px] leading-[1.5] text-[#6a6961]">
                      Ci aiutano a misurare in forma aggregata le visite e migliorare i servizi per
                      il Canton Ticino.
                    </p>
                  </label>

                  <label className="flex cursor-pointer flex-col justify-between rounded-[4px] border border-[#ccc094]/60 bg-white p-3.5 transition-colors hover:border-[#1a190e]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[14px] font-bold text-[#1a190e]">
                        Marketing e conversioni
                      </span>
                      <input
                        type="checkbox"
                        checked={marketing}
                        onChange={(e) => setMarketing(e.target.checked)}
                        className="h-[18px] w-[18px] shrink-0 rounded-[3px] border border-[#ccc094] accent-[#1a190e] cursor-pointer"
                      />
                    </div>
                    <p className="mt-1.5 text-[12px] leading-[1.5] text-[#6a6961]">
                      Utilizzati solo previo consenso per valutare l’efficacia delle nostre campagne
                      informative.
                    </p>
                  </label>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end">
              <button
                type="button"
                onClick={handleRejectOptional}
                className="inline-flex h-[44px] items-center justify-center rounded-[4px] border border-[#ccc094] bg-white px-4 text-[14px] font-bold text-[#1a190e] transition-colors duration-150 hover:bg-[#f5f5f5] cursor-pointer"
              >
                Rifiuta non essenziali
              </button>

              <button
                type="button"
                onClick={() => setCustomizeOpen((prev) => !prev)}
                aria-expanded={customizeOpen}
                className="inline-flex h-[44px] items-center justify-center gap-1.5 rounded-[4px] border border-[#ccc094] bg-white px-4 text-[14px] font-semibold text-[#1a190e] transition-colors duration-150 hover:bg-[#f5f5f5] cursor-pointer"
              >
                <SlidersHorizontal className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span>{customizeOpen ? 'Nascondi opzioni' : 'Personalizza'}</span>
              </button>

              {customizeOpen && (
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className="inline-flex h-[44px] items-center justify-center rounded-[4px] border border-[#1a190e] bg-[#312e1e] px-5 text-[14px] font-bold text-[#fefdfc] transition-colors duration-150 hover:bg-[#1a190e] cursor-pointer"
                >
                  Salva preferenze
                </button>
              )}

              <button
                type="button"
                onClick={handleAcceptAll}
                className="inline-flex h-[44px] items-center justify-center rounded-[4px] bg-[#ffde3c] px-5 text-[14px] font-bold text-[#1a190e] shadow-[0_2px_6px_rgba(26,25,14,0.12)] transition-colors duration-150 hover:bg-[#f2cf2a] cursor-pointer"
              >
                Accetta tutti
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
