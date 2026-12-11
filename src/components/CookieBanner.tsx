import { ShieldCheck, Check, X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

export interface CookieConsentPreferences {
  essential: true;
  updatedAt: string;
}

export const COOKIE_CONSENT_STORAGE_KEY = 'pct_cookie_consent_v1';

export function readStoredCookieConsent(): CookieConsentPreferences | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && 'essential' in parsed) {
      const obj = parsed as Record<string, unknown>;
      if (obj.essential === true) {
        return {
          essential: true,
          updatedAt: typeof obj.updatedAt === 'string' ? obj.updatedAt : new Date().toISOString(),
        };
      }
    }
    return null;
  } catch {
    return null;
  }
}

export function saveCookieConsent(): CookieConsentPreferences {
  const next: CookieConsentPreferences = {
    essential: true,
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
  canCloseWithoutSaving,
  onSave,
  onClose,
  onOpenPrivacy,
}: CookieBannerProps) {
  const prefersReduced = useReducedMotion();

  const handleAcknowledge = () => {
    const saved = saveCookieConsent();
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
                <div className="flex items-center gap-2 text-[12.5px] font-bold tracking-[0.02em] text-[#6a6961]">
                  <ShieldCheck className="h-4 w-4 text-[#1a190e]" strokeWidth={2} aria-hidden="true" />
                  <span>Protezione dei dati · Svizzera (LPD / LTC)</span>
                </div>
                <h2
                  id="cookie-banner-title"
                  className="mt-1 text-[18px] sm:text-[20px] font-extrabold leading-[1.25] text-[#1a190e]"
                >
                  Informativa sui cookie tecnici
                </h2>
                <p className="mt-1.5 max-w-[68ch] text-[14.5px] leading-[1.65] text-[#312e1e]">
                  Questo sito utilizza esclusivamente strumenti tecnici essenziali per il
                  funzionamento e la sicurezza del modulo. Nessun cookie di analisi o marketing è
                  attivo (vedi{' '}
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
                  aria-label="Chiudi informativa cookie"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[#ccc094] text-[#1a190e] hover:bg-[#f5f5f5] cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="mt-4 flex flex-col gap-3 border-t border-[#ccc094]/50 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13.5px] leading-[1.5] text-[#312e1e]">
                <span className="inline-flex items-center gap-1 font-bold text-[#1a190e]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                  Essenziali
                </span>
                <span aria-hidden="true" className="text-[#6a6961]">·</span>
                <span>Solo archiviazione tecnica necessaria per inviare e ricordare la scelta.</span>
              </div>

              <button
                type="button"
                onClick={handleAcknowledge}
                className="inline-flex h-[44px] shrink-0 items-center justify-center rounded-[4px] bg-[#ffde3c] px-5 text-[14px] font-bold text-[#1a190e] shadow-[0_2px_6px_rgba(26,25,14,0.12)] transition-colors duration-150 hover:bg-[#f2cf2a] cursor-pointer"
              >
                Ho capito
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
