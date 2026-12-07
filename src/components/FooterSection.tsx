import { ArrowUpRight, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { type ServiceOptionId } from '../data/landingData';

interface FooterSectionProps {
  selectedService: ServiceOptionId;
  onJumpToForm: () => void;
  onOpenPrivacy: () => void;
  onOpenCookieSettings: () => void;
}

export function FooterSection({
  selectedService,
  onJumpToForm,
  onOpenPrivacy,
  onOpenCookieSettings,
}: FooterSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <footer className="bg-[#312e1e] py-[64px] text-[#fefdfc]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Brand & service area */}
          <div className="md:col-span-5">
            <p className="text-[22px] font-extrabold tracking-[-0.02em] text-[#fefdfc]">
              Preventivi Casa Ticino
            </p>
            <p className="mt-3 max-w-[44ch] text-[14px] leading-[1.65] text-[#ccc094]">
              Servizio gratuito per richiedere un preventivo su misura a installatori qualificati
              in tutto il Canton Ticino per finestre, serramenti, persiane, lamelle a pacco, porte
              blindate, parapetti in vetro, tende da sole, pergole e zanzariere: Lugano, Bellinzona,
              Locarno, Mendrisio, Chiasso e Tre Valli.
            </p>
          </div>

          {/* Column 2: Quick links */}
          <div className="md:col-span-3">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#ccc094]">
              Sezioni
            </p>
            <ul className="mt-3 space-y-2.5 text-[14px]">
              <li>
                <a
                  href="#servizi"
                  className="text-[#fefdfc] transition-colors duration-200 hover:text-[#ffde3c]"
                >
                  Servizi e soluzioni
                </a>
              </li>
              <li>
                <a
                  href="#come-funziona"
                  className="text-[#fefdfc] transition-colors duration-200 hover:text-[#ffde3c]"
                >
                  Come funziona (3 fasi)
                </a>
              </li>
              <li>
                <a
                  href="#domande"
                  className="text-[#fefdfc] transition-colors duration-200 hover:text-[#ffde3c]"
                >
                  Domande frequenti
                </a>
              </li>
              <li>
                <a
                  href="#modulo-preventivo"
                  className="text-[#fefdfc] transition-colors duration-200 hover:text-[#ffde3c]"
                >
                  Modulo preventivo
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Repeated primary action */}
          <div className="md:col-span-4">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#ccc094]">
              Preventivo gratuito in 24h
            </p>
            <p className="mt-3 text-[14px] leading-[1.6] text-[#fefdfc]/90">
              Vuoi risparmiare sul riscaldamento o valorizzare terrazzo e facciata? Ricevi un
              preventivo gratuito da un installatore locale, senza impegno.
            </p>
            <motion.button
              type="button"
              onClick={onJumpToForm}
              whileHover={prefersReduced ? undefined : { y: -1 }}
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
              className="mt-4 inline-flex h-[52px] items-center justify-center gap-2 rounded-[4px] bg-[#ffde3c] px-6 text-[15px] font-bold text-[#1a190e] shadow-[0_2px_6px_rgba(26,25,14,0.2)] transition-colors duration-200 hover:bg-[#f2cf2a] cursor-pointer"
            >
              <span>Ricevi il tuo preventivo gratuito in 24h</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </motion.button>
            <div className="mt-3">
              <a
                href={`mailto:info@sititicino.ch?subject=${encodeURIComponent(
                  'Richiesta preventivo – ' + selectedService
                )}`}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#ffde3c] underline underline-offset-[3px] transition-colors duration-200 hover:text-[#f2cf2a]"
              >
                <Mail className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span>Scrivici via email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Inline Privacy Policy Summary (LPD Svizzera) */}
        <div
          id="privacy"
          className="mt-12 border-t border-[#ccc094]/30 pt-8"
        >
          <h2 className="text-[14px] font-bold uppercase tracking-[0.06em] text-[#fefdfc]">
            Informativa sulla privacy (LPD — Svizzera)
          </h2>
          <p className="mt-2 max-w-[92ch] text-[13px] leading-[1.65] text-[#ccc094]">
            Titolare del trattamento: Connect & Create di G. Sestito, Morbio Inferiore (TI),
            Svizzera,{' '}
            <a
              href="mailto:info@sititicino.ch"
              className="underline underline-offset-[2px] transition-colors duration-200 hover:text-[#ffde3c]"
            >
              info@sititicino.ch
            </a>
            . I dati
            inseriti nel modulo (servizio, nome, telefono, Comune o NPA, e-mail e note) sono
            memorizzati e inoltrati tramite servizi Google (Fogli e Apps Script) usati come
            fornitore, prima di essere comunicati a installatori partner selezionati per zona e
            servizio, solo per preventivo e sopralluogo, in conformità alla Legge federale sulla
            protezione dei dati (LPD). Il sito
            è un servizio di intermediazione e non è parte del contratto tra cliente e installatore;
            l’intermediario può ricevere una commissione dall’installatore. Conservazione limitata
            al tempo necessario alla gestione della richiesta; diritti LPD di accesso, rettifica e
            cancellazione sempre esercitabili.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#ccc094]/80">
            <p>© {new Date().getFullYear()} Preventivi Casa Ticino · Canton Ticino, Svizzera</p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="font-semibold text-[#ffde3c] underline underline-offset-[3px] hover:text-[#f2cf2a] cursor-pointer"
              >
                Gestisci cookie
              </button>
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="font-semibold text-[#ffde3c] underline underline-offset-[3px] hover:text-[#f2cf2a] cursor-pointer"
              >
                Leggi l’informativa completa
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
