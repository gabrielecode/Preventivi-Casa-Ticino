import { ArrowUpRight, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { type ServiceOptionId } from '../data/landingData';
import { TICINO_CITIES } from '../data/localPagesData';

interface FooterSectionProps {
  selectedService: ServiceOptionId;
  onNavigate: (path: string) => void;
  onJumpToForm: () => void;
  onOpenPrivacy: () => void;
  onOpenCookieSettings: () => void;
}

export function FooterSection({
  selectedService,
  onNavigate,
  onJumpToForm,
  onOpenPrivacy,
  onOpenCookieSettings,
}: FooterSectionProps) {
  const prefersReduced = useReducedMotion();

  const handleRouteLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#312e1e] py-12 sm:py-[64px] text-[#fefdfc]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-12">
          {/* Column 1: Brand, NAP & service area */}
          <div className="md:col-span-4">
            <p className="text-[22px] font-extrabold tracking-[-0.02em] text-[#fefdfc]">
              Preventivi Casa Ticino
            </p>
            <p className="mt-3 max-w-[44ch] text-[14px] leading-[1.6] text-[#ccc094]">
              Servizio gratuito in Canton Ticino per finestre, serramenti, persiane, porte
              blindate, parapetti, tende da sole, pergole e zanzariere.
            </p>
            <p className="mt-3 text-[13px] leading-[1.55] text-[#fefdfc]/85">
              Connect &amp; Create di G. Sestito · 6834 Morbio Inferiore (TI), Svizzera
            </p>
          </div>

          {/* Mobile 2-column wrapper for Informazioni + Zone servite */}
          <div className="grid grid-cols-2 gap-6 md:contents">
            {/* Column 2: Informazioni & E-E-A-T */}
            <div className="md:col-span-2">
              <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#ccc094]">
                Informazioni
              </p>
              <ul className="mt-3 space-y-2 text-[14px]">
                <li>
                  <a
                    href="/chi-siamo"
                    onClick={(e) => handleRouteLink(e, '/chi-siamo')}
                    className="inline-block py-0.5 text-[#fefdfc] transition-colors duration-200 hover:text-[#ffde3c]"
                  >
                    Chi siamo
                  </a>
                </li>
                <li>
                  <a
                    href="/contatti"
                    onClick={(e) => handleRouteLink(e, '/contatti')}
                    className="inline-block py-0.5 text-[#fefdfc] transition-colors duration-200 hover:text-[#ffde3c]"
                  >
                    Contatti
                  </a>
                </li>
                <li>
                  <a
                    href="/termini-di-servizio"
                    onClick={(e) => handleRouteLink(e, '/termini-di-servizio')}
                    className="inline-block py-0.5 text-[#fefdfc] transition-colors duration-200 hover:text-[#ffde3c]"
                  >
                    Termini di servizio
                  </a>
                </li>
                <li>
                  <a
                    href="/termini-di-servizio"
                    onClick={(e) => handleRouteLink(e, '/termini-di-servizio')}
                    className="inline-block py-0.5 text-[#fefdfc] transition-colors duration-200 hover:text-[#ffde3c]"
                  >
                    Politica editoriale
                  </a>
                </li>
                <li>
                  <a
                    href="/per-installatori"
                    onClick={(e) => handleRouteLink(e, '/per-installatori')}
                    className="inline-block py-0.5 text-[#fefdfc] transition-colors duration-200 hover:text-[#ffde3c]"
                  >
                    Sei un installatore? Candidati
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3: Zone Ticino */}
            <div className="md:col-span-2">
              <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#ccc094]">
                Zone servite
              </p>
              <ul className="mt-3 space-y-2 text-[14px]">
                {TICINO_CITIES.map((city) => (
                  <li key={city.slug}>
                    <a
                      href={`/${city.slug}`}
                      onClick={(e) => handleRouteLink(e, `/${city.slug}`)}
                      className="inline-block py-0.5 text-[#fefdfc] transition-colors duration-200 hover:text-[#ffde3c]"
                    >
                      {city.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: Primary action & Direct contact */}
          <div className="md:col-span-4">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#ccc094]">
              Preventivo gratuito in Ticino
            </p>
            <p className="mt-3 text-[14px] leading-[1.6] text-[#fefdfc]/90">
              Vuoi risparmiare sul riscaldamento o valorizzare il terrazzo? Ti ricontattiamo entro
              1-2 giorni lavorativi da installatori partner selezionati, senza impegno.
            </p>
            <motion.button
              type="button"
              onClick={onJumpToForm}
              whileHover={prefersReduced ? undefined : { y: -1 }}
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
              className="mt-4 inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#ffde3c] px-5 sm:px-6 py-2.5 text-[14px] sm:text-[15px] font-bold text-[#1a190e] shadow-[0_2px_6px_rgba(26,25,14,0.2)] transition-colors duration-200 hover:bg-[#f2cf2a] cursor-pointer"
            >
              <span>Richiedi il tuo preventivo gratuito</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </motion.button>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:info@sititicino.ch?subject=${encodeURIComponent(
                  'Richiesta preventivo – ' + selectedService
                )}`}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#ffde3c] underline underline-offset-[3px] transition-colors duration-200 hover:text-[#f2cf2a]"
              >
                <Mail className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                <span>info@sititicino.ch</span>
              </a>
              <a
                href="/llms.txt"
                className="text-[13px] font-semibold text-[#ccc094] underline underline-offset-[3px] hover:text-[#ffde3c]"
              >
                llms.txt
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
            Titolare del trattamento: Connect &amp; Create di G. Sestito, 6834 Morbio Inferiore (TI),
            Svizzera,{' '}
            <a
              href="mailto:info@sititicino.ch"
              className="underline underline-offset-[2px] transition-colors duration-200 hover:text-[#ffde3c]"
            >
              info@sititicino.ch
            </a>
            . I dati del modulo (servizio, nome, telefono, Comune o NPA, e-mail e note) sono
            gestiti tramite servizi Google (Fogli e Apps Script) e trasmessi a installatori partner
            della tua zona solo per sopralluogo e preventivo, secondo la LPD svizzera. Il portale
            svolge intermediazione gratuita e può ricevere una commissione dal partner. Puoi
            chiedere in ogni momento accesso, rettifica o cancellazione dei dati.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#ccc094]/80">
            <p>
              © {new Date().getFullYear()} Preventivi Casa Ticino · Aggiornato il{' '}
              <time dateTime="2026-12-07">7 dicembre 2026</time>
            </p>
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
