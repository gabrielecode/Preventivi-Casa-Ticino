import { ArrowLeft, ArrowUpRight, Check, MapPin, Mail, Building2, ShieldCheck } from 'lucide-react';
import { TICINO_CITIES, SIA_STANDARDS, type CityPageData } from '../data/localPagesData';

interface SubPageViewProps {
  path: string;
  onNavigate: (path: string) => void;
  onJumpToFormFromSubpage: (prefillCity?: string) => void;
}

function CityDetailPage({
  city,
  onNavigate,
  onJumpToFormFromSubpage,
}: {
  city: CityPageData;
  onNavigate: (path: string) => void;
  onJumpToFormFromSubpage: (prefillCity?: string) => void;
}) {
  return (
    <article className="mx-auto max-w-[1000px] px-4 py-8 sm:px-6 sm:py-14">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/');
        }}
        className="inline-flex min-h-[40px] items-center gap-1.5 text-[14px] font-bold text-[#1a190e] underline underline-offset-[3px] hover:text-[#6a6961]"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        <span>Torna alla pagina principale</span>
      </a>

      <div className="mt-5 sm:mt-6 rounded-[6px] bg-[#312e1e] p-5 text-[#fefdfc] sm:p-10">
        <div className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.08em] text-[#ffde3c]">
          <MapPin className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>
            {city.region} · NPA {city.npaRange}
          </span>
        </div>
        <h1 className="mt-2 text-[26px] min-[390px]:text-[30px] font-extrabold leading-[1.12] sm:text-[42px]">
          Finestre, serramenti, persiane, tende e pergole a {city.name}
        </h1>
        <p className="mt-4 max-w-[65ch] text-[15px] sm:text-[16px] leading-[1.6] text-[#fefdfc]/90">
          {city.intro}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onJumpToFormFromSubpage(city.name)}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#ffde3c] px-5 py-2.5 text-[14px] sm:text-[15px] font-bold text-[#1a190e] hover:bg-[#f2cf2a] cursor-pointer"
          >
            <span>Richiedi preventivo gratuito a {city.name}</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        <section className="rounded-[6px] border border-[#ccc094]/60 bg-white p-5">
          <h2 className="text-[18px] font-bold text-[#1a190e]">Clima e isolamento locale</h2>
          <p className="mt-2 text-[14px] leading-[1.6] text-[#312e1e]">{city.climateNote}</p>
        </section>
        <section className="rounded-[6px] border border-[#ccc094]/60 bg-white p-5">
          <h2 className="text-[18px] font-bold text-[#1a190e]">Edifici e architettura</h2>
          <p className="mt-2 text-[14px] leading-[1.6] text-[#312e1e]">{city.architectureNote}</p>
        </section>
        <section className="rounded-[6px] border border-[#ccc094]/60 bg-white p-5">
          <h2 className="text-[18px] font-bold text-[#1a190e]">Permessi e regole comunali</h2>
          <p className="mt-2 text-[14px] leading-[1.6] text-[#312e1e]">{city.permitsNote}</p>
        </section>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="rounded-[6px] bg-[#f5f5f5] p-6">
          <h2 className="text-[20px] font-bold text-[#1a190e]">Zone e quartieri serviti</h2>
          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {city.neighborhoods.map((area) => (
              <li key={area} className="flex items-center gap-2 text-[14px] font-semibold text-[#312e1e]">
                <Check className="h-4 w-4 shrink-0 text-[#1a190e]" strokeWidth={2.5} aria-hidden="true" />
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-[6px] bg-[#f5f5f5] p-6">
          <h2 className="text-[20px] font-bold text-[#1a190e]">Interventi più richiesti</h2>
          <ul className="mt-3 space-y-2">
            {city.popularServices.map((srv) => (
              <li key={srv} className="flex items-center gap-2 text-[14px] font-semibold text-[#312e1e]">
                <Check className="h-4 w-4 shrink-0 text-[#1a190e]" strokeWidth={2.5} aria-hidden="true" />
                <span>{srv}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="mt-10 space-y-4">
        <h2 className="text-[24px] font-extrabold text-[#1a190e]">
          Domande frequenti per {city.name}
        </h2>
        {city.localFaq.map((faq) => (
          <div key={faq.question} className="rounded-[6px] border border-[#ccc094]/60 bg-white p-5">
            <h3 className="text-[17px] font-bold text-[#1a190e]">{faq.question}</h3>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#312e1e]">{faq.answer}</p>
          </div>
        ))}
      </section>

      <div className="mt-10 border-t border-[#ccc094]/50 pt-6 text-[13px] text-[#6a6961]">
        <p>
          Redazione Tecnica: Gabriele Sestito · Aggiornato il{' '}
          <time dateTime="2026-12-07">7 dicembre 2026</time>.
        </p>
      </div>
    </article>
  );
}

export function SubPageView({
  path,
  onNavigate,
  onJumpToFormFromSubpage,
}: SubPageViewProps) {
  const normalized = path.replace(/\/+$/, '') || '/';
  const cityMatch = TICINO_CITIES.find((c) => `/${c.slug}` === normalized);

  if (cityMatch) {
    return (
      <CityDetailPage
        city={cityMatch}
        onNavigate={onNavigate}
        onJumpToFormFromSubpage={onJumpToFormFromSubpage}
      />
    );
  }

  if (normalized === '/chi-siamo') {
    return (
      <article className="mx-auto max-w-[900px] px-4 py-8 sm:px-6 sm:py-14">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex min-h-[40px] items-center gap-1.5 text-[14px] font-bold text-[#1a190e] underline underline-offset-[3px] hover:text-[#6a6961]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>Torna alla pagina principale</span>
        </a>

        <h1 className="mt-5 text-[28px] min-[390px]:text-[32px] font-extrabold leading-[1.15] text-[#1a190e] sm:text-[42px]">
          Chi siamo — Preventivi Casa Ticino
        </h1>
        <p className="mt-4 text-[16px] leading-[1.65] text-[#312e1e]">
          Preventivi Casa Ticino è un servizio locale gestito da{' '}
          <strong>Connect &amp; Create di G. Sestito</strong>, con sede a Morbio Inferiore (TI).
          Mettiamo in contatto diretto privati e aziende del Canton Ticino con posatori indipendenti
          qualificati per finestre, serramenti, persiane, tende da sole e pergole.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="rounded-[6px] border border-[#ccc094]/60 bg-[#f5f5f5] p-6">
            <h2 className="text-[18px] font-bold text-[#1a190e]">Come selezioniamo i partner</h2>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#312e1e]">
              Collaboriamo solo con aziende e artigiani attivi sul territorio ticinese, in grado di
              eseguire rilievi misure in loco e posa conforme alle norme SIA e VKF.
            </p>
          </div>
          <div className="rounded-[6px] border border-[#ccc094]/60 bg-[#f5f5f5] p-6">
            <h2 className="text-[18px] font-bold text-[#1a190e]">Servizio trasparente e gratuito</h2>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#312e1e]">
              Per chi richiede un preventivo il portale è sempre gratuito e senza vincoli. Nessun
              call center: vieni contattato solo dal tecnico della tua zona.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-[6px] border border-[#ccc094]/60 bg-white p-6">
          <h2 className="text-[20px] font-bold text-[#1a190e]">Responsabile editoriale e tecnico</h2>
          <p className="mt-2 text-[14px] leading-[1.6] text-[#312e1e]">
            <strong>Gabriele Sestito</strong> — Coordinatore del portale presso Connect &amp; Create
            di G. Sestito, 6834 Morbio Inferiore (TI), Svizzera. I testi tecnici fanno riferimento
            alle linee guida ufficiali del{' '}
            <a
              href="https://www4.ti.ch/dt/da/spaas/ufficio-energia/incentivi"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline"
            >
              Programma Edifici Canton Ticino
            </a>{' '}
            e alle norme{' '}
            <a
              href="https://www.sia.ch/it/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline"
            >
              SIA
            </a>
            .
          </p>
          <p className="mt-2 text-[13px] text-[#6a6961]">
            Ultimo aggiornamento: <time dateTime="2026-12-07">7 dicembre 2026</time>
          </p>
        </div>
      </article>
    );
  }

  if (normalized === '/contatti') {
    return (
      <article className="mx-auto max-w-[900px] px-4 py-8 sm:px-6 sm:py-14">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex min-h-[40px] items-center gap-1.5 text-[14px] font-bold text-[#1a190e] underline underline-offset-[3px] hover:text-[#6a6961]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          <span>Torna alla pagina principale</span>
        </a>

        <h1 className="mt-5 text-[28px] min-[390px]:text-[32px] font-extrabold leading-[1.15] text-[#1a190e] sm:text-[42px]">
          Contatti e sede operativa in Ticino
        </h1>
        <p className="mt-4 text-[16px] leading-[1.65] text-[#312e1e]">
          Hai domande su una richiesta inviata, vuoi segnalare un partner oppure collaborare come
          installatore in Canton Ticino? Scrivici usando i recapiti ufficiali qui sotto.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-[6px] border border-[#ccc094]/60 bg-[#f5f5f5] p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#1a190e]">
              <Building2 className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              <h2 className="text-[18px] font-bold">Sede e dati aziendali (NAP)</h2>
            </div>
            <p className="text-[14px] leading-[1.6] text-[#312e1e]">
              <strong>Preventivi Casa Ticino</strong>
              <br />
              Connect &amp; Create di G. Sestito
              <br />
              6834 Morbio Inferiore (TI), Svizzera
            </p>
            <p className="text-[14px] text-[#312e1e]">
              Orari segreteria: Lun – Ven, 08:30 – 18:00
            </p>
          </div>

          <div className="rounded-[6px] border border-[#ccc094]/60 bg-[#f5f5f5] p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#1a190e]">
              <Mail className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              <h2 className="text-[18px] font-bold">Recapito diretto e richieste</h2>
            </div>
            <p className="text-[14px] leading-[1.6] text-[#312e1e]">
              Email:{' '}
              <a
                href="mailto:info@sititicino.ch"
                className="font-bold text-[#1a190e] underline underline-offset-[2px]"
              >
                info@sititicino.ch
              </a>
            </p>
            <button
              type="button"
              onClick={() => onJumpToFormFromSubpage()}
              className="inline-flex h-[44px] items-center gap-2 rounded-[4px] bg-[#ffde3c] px-4 text-[14px] font-bold text-[#1a190e] hover:bg-[#f2cf2a] cursor-pointer"
            >
              <span>Vai al modulo preventivo gratuito</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="mx-auto max-w-[900px] px-4 py-8 sm:px-6 sm:py-14">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/');
        }}
        className="inline-flex min-h-[40px] items-center gap-1.5 text-[14px] font-bold text-[#1a190e] underline underline-offset-[3px] hover:text-[#6a6961]"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        <span>Torna alla pagina principale</span>
      </a>

      <h1 className="mt-5 text-[28px] min-[390px]:text-[32px] font-extrabold leading-[1.15] text-[#1a190e] sm:text-[42px]">
        Termini di servizio e politica editoriale
      </h1>
      <p className="mt-3 text-[13px] text-[#6a6961]">
        Pubblicato il <time dateTime="2026-06-01">1 giugno 2026</time> · Aggiornato il{' '}
        <time dateTime="2026-12-07">7 dicembre 2026</time>
      </p>

      <div className="mt-8 space-y-6 text-[15px] leading-[1.65] text-[#312e1e]">
        <section className="rounded-[6px] border border-[#ccc094]/60 bg-white p-6">
          <h2 className="text-[19px] font-bold text-[#1a190e]">1. Natura del servizio</h2>
          <p className="mt-2">
            Preventivi Casa Ticino (gestito da Connect &amp; Create di G. Sestito, Morbio Inferiore
            TI) opera come servizio gratuito di intermediazione. Il portale trasmette la richiesta
            dell’utente a installatori partner attivi nella zona indicata e non esegue in proprio
            lavori edili o di posa.
          </p>
        </section>

        <section className="rounded-[6px] border border-[#ccc094]/60 bg-white p-6">
          <h2 className="text-[19px] font-bold text-[#1a190e]">
            2. Gratuità e rapporto contrattuale
          </h2>
          <p className="mt-2">
            L’invio del modulo e il sopralluogo informativo sono gratuiti per il richiedente e senza
            alcun vincolo d’acquisto. L’eventuale contratto di fornitura e posa viene concluso
            direttamente tra cliente e installatore scelto. Per il servizio di messa in contatto,
            l’intermediario può ricevere un compenso dall’azienda partner.
          </p>
        </section>

        <section className="rounded-[6px] border border-[#ccc094]/60 bg-white p-6">
          <h2 className="text-[19px] font-bold text-[#1a190e]">
            3. Politica editoriale e verifica delle fonti
          </h2>
          <p className="mt-2">
            Le informazioni tecniche su serramenti, parapetti, porte tagliafuoco e sussidi cantonali
            vengono redatte da Gabriele Sestito e riviste periodicamente rispetto alle pubblicazioni
            ufficiali svizzere:
          </p>
          <ul className="mt-3 space-y-1.5">
            {SIA_STANDARDS.map((s) => (
              <li key={s.code} className="flex items-center gap-2 text-[14px]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#1a190e]" strokeWidth={2} aria-hidden="true" />
                <a
                  href={s.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-[2px]"
                >
                  {s.code} — {s.sourceLabel}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
