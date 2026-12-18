import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  const prefersReduced = useReducedMotion();
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const rafId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !modalRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !modalRef.current.contains(document.activeElement)
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#312e1e]/75"
          />

          <motion.div
            ref={modalRef}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
            className="relative z-10 max-h-[85vh] w-full max-w-[640px] overflow-y-auto rounded-[6px] bg-[#fefdfc] p-6 sm:p-8 text-[#1a190e] shadow-[0_16px_40px_rgba(26,25,14,0.28)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#ccc094]/50 pb-4">
              <div>
                <p className="text-[13px] font-bold tracking-[0.02em] text-[#6a6961]">
                  Protezione dei dati · Svizzera (LPD)
                </p>
                <h2
                  id="privacy-modal-title"
                  className="mt-1 text-[22px] font-extrabold leading-[1.2] text-[#1a190e]"
                >
                  Informativa sul trattamento dei dati personali
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Chiudi informativa"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[#ccc094] text-[#1a190e] hover:bg-[#f5f5f5] cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 max-w-[62ch] space-y-5 text-[14.5px] leading-[1.7] text-[#312e1e]">
              <div>
                <h3 className="text-[15.5px] font-bold text-[#1a190e]">1. Titolare del trattamento</h3>
                <p className="mt-1.5">
                  Il titolare del trattamento dei dati raccolti tramite Preventivi Casa Ticino è{' '}
                  <strong>Connect & Create di G. Sestito</strong>, con sede in{' '}
                  <strong>Morbio Inferiore (TI), Svizzera</strong>, e-mail{' '}
                  <strong>
                    <a
                      href="mailto:info@sititicino.ch"
                      className="underline underline-offset-[2px] hover:text-[#1a190e]"
                    >
                      info@sititicino.ch
                    </a>
                  </strong>
                  , nel rispetto della
                  Legge federale svizzera sulla protezione dei dati (LPD).
                </p>
              </div>

              <div>
                <h3 className="text-[15.5px] font-bold text-[#1a190e]">
                  2. Dati raccolti, finalità e comunicazione ai partner
                </h3>
                <p className="mt-1.5">
                  Raccogliamo esclusivamente i dati inseriti nel modulo: servizio richiesto, nome,
                  numero di telefono, Comune/NPA, indirizzo e-mail (facoltativo) e note. Il sito è
                  ospitato su Vercel e i dati del modulo sono memorizzati e inoltrati tramite
                  servizi Google (Fogli e Apps Script), utilizzati come fornitore tecnico con
                  possibili server situati fuori dalla Svizzera nel rispetto delle garanzie previste
                  dalla LPD. Successivamente i dati vengono comunicati a installatori partner
                  selezionati per zona e servizio al solo scopo di gestire il sopralluogo e
                  predisporre il preventivo richiesto.
                </p>
              </div>

              <div>
                <h3 className="text-[15.5px] font-bold text-[#1a190e]">
                  3. Servizio di intermediazione e compensi
                </h3>
                <p className="mt-1.5">
                  Questo sito opera esclusivamente come servizio di intermediazione tra richiedenti
                  e installatori partner e non è parte dell’eventuale contratto stipulato tra
                  cliente e installatore. Per il servizio di messa in contatto, l’intermediario può
                  ricevere una commissione dall’installatore partner.
                </p>
              </div>

              <div>
                <h3 className="text-[15.5px] font-bold text-[#1a190e]">
                  4. Conservazione limitata dei dati
                </h3>
                <p className="mt-1.5">
                  I dati sono conservati per un periodo massimo di 12 mesi dalla richiesta per
                  gestire il preventivo e l’eventuale assistenza correlata, dopodiché vengono
                  cancellati (salvo diversi obblighi di legge), e non vengono mai ceduti a terzi
                  per finalità pubblicitarie.
                </p>
              </div>

              <div>
                <h3 className="text-[15.5px] font-bold text-[#1a190e]">
                  5. Diritti dell’interessato (LPD)
                </h3>
                <p className="mt-1.5">
                  In conformità alla LPD, puoi esercitare in qualsiasi momento i diritti di accesso,
                  rettifica e cancellazione dei tuoi dati scrivendo a{' '}
                  <strong>
                    <a
                      href="mailto:info@sititicino.ch"
                      className="underline underline-offset-[2px] hover:text-[#1a190e]"
                    >
                      info@sititicino.ch
                    </a>
                  </strong>
                  .
                </p>
              </div>

              <div>
                <h3 className="text-[15.5px] font-bold text-[#1a190e]">
                  6. Cookie e preferenze di consenso (LPD / LTC)
                </h3>
                <p className="mt-1.5">
                  Il sito utilizza esclusivamente cookie tecnici e archiviazione locale strettamente
                  necessari al funzionamento e alla memorizzazione della presa visione
                  dell’informativa. Nessun cookie di analisi, profilazione o marketing è attivo;
                  puoi riaprire l’avviso in qualsiasi momento tramite il pulsante «Gestisci cookie»
                  nel piè di pagina.
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-[#ccc094]/50 pt-4 text-right">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-[44px] items-center justify-center rounded-[4px] bg-[#ffde3c] px-5 text-[14px] font-bold text-[#1a190e] hover:bg-[#f2cf2a] cursor-pointer"
              >
                Chiudi e torna al modulo
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
