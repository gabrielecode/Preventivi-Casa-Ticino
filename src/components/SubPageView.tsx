import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  MapPin,
  Mail,
  Building2,
  ShieldCheck,
  ExternalLink,
  Clock,
  Quote,
  FileText,
  UserCheck,
  Compass,
} from 'lucide-react';
import {
  TICINO_CITIES,
  SIA_STANDARDS,
  EDITORIAL_AUTHOR,
  type CityPageData,
} from '../data/localPagesData';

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
  const otherCities = TICINO_CITIES.filter((c) => c.slug !== city.slug);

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
        <span className="font-semibold text-[#6a6961]">{city.name} (NPA {city.npaRange})</span>
      </nav>

      {/* Modulo 1: Introduzione Locale (H1 + ~150 parole, punto di riferimento, clima/urbanistica, percorrenza) */}
      <header className="mt-5 sm:mt-6 rounded-[6px] bg-[#312e1e] p-6 text-[#fefdfc] sm:p-10">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-semibold text-[#ffde3c]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>{city.region}</span>
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">NPA {city.npaRange}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5 text-[#fefdfc]/90">
            <Clock className="h-3.5 w-3.5 shrink-0 text-[#ffde3c]" strokeWidth={2} aria-hidden="true" />
            <span>{city.travelTimeFromHq}</span>
          </span>
        </div>

        <h1 className="mt-3 text-balance text-[26px] min-[390px]:text-[30px] font-extrabold leading-[1.14] tracking-[-0.01em] sm:text-[40px]">
          {city.heroTitle}
        </h1>

        <p className="mt-3 text-[13px] font-semibold text-[#ffde3c]/95">
          Punti di riferimento locali: {city.landmark}
        </p>

        <div className="mt-4 space-y-3 max-w-[70ch] text-[15px] sm:text-[16px] leading-[1.65] text-[#fefdfc]/92">
          {city.introParagraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => onJumpToFormFromSubpage(city.name)}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#ffde3c] px-5 py-2.5 text-[14px] sm:text-[15px] font-bold text-[#1a190e] transition-colors duration-150 hover:bg-[#f2cf2a] cursor-pointer whitespace-nowrap"
          >
            <span>Richiedi preventivo gratuito a {city.name}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          </button>
          <p className="text-[13px] text-[#fefdfc]/80">
            Sopralluogo gratuito e preventivo scritto in CHF entro 24h lavorative.
          </p>
        </div>
      </header>

      {/* Modulo 2: Prova Sociale e Lavori Reali (Micro-casi studio + Testimonianza locale) */}
      <section className="mt-10 sm:mt-12" aria-labelledby="lavori-reali-heading">
        <div className="max-w-[74ch]">
          <p className="text-[12px] font-bold text-[#6a6961]">
            Interventi documentati nel distretto
          </p>
          <h2
            id="lavori-reali-heading"
            className="mt-1 text-balance text-[24px] font-extrabold leading-[1.2] text-[#1a190e] sm:text-[30px]"
          >
            Lavori reali e testimonianze a {city.name}
          </h2>
          <p className="mt-2 text-[15px] leading-[1.6] text-[#312e1e]">
            Esempi concreti di posa coordinati con i nostri artigiani nella zona di {city.name}, con
            dettaglio tecnico del problema risolto e risultato misurato sull’immobile.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {city.caseStudies.map((cs) => (
            <div
              key={cs.title}
              className="flex flex-col justify-between rounded-[6px] border border-[#ccc094]/60 bg-white p-6"
            >
              <div>
                <p className="text-[12px] font-bold text-[#6a6961]">{cs.propertyType}</p>
                <h3 className="mt-1.5 text-[19px] font-extrabold leading-[1.25] text-[#1a190e]">
                  {cs.title}
                </h3>
                <dl className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[#312e1e]">
                  <div>
                    <dt className="font-bold text-[#1a190e]">Problema riscontrato:</dt>
                    <dd className="mt-0.5">{cs.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#1a190e]">Soluzione tecnica adottata:</dt>
                    <dd className="mt-0.5">{cs.solution}</dd>
                  </div>
                  <div className="border-t border-[#ccc094]/40 pt-3">
                    <dt className="font-bold text-[#1a190e]">Risultato ottenuto:</dt>
                    <dd className="mt-0.5 font-semibold text-[#1a190e]">{cs.result}</dd>
                  </div>
                </dl>
              </div>
            </div>
          ))}
        </div>

        <figure className="mt-6 rounded-[6px] border border-[#ccc094]/60 bg-[#f5f5f5] p-6">
          <div className="flex items-start gap-3">
            <Quote className="mt-0.5 h-5 w-5 shrink-0 text-[#312e1e]" strokeWidth={2} aria-hidden="true" />
            <div>
              <blockquote className="text-[15px] sm:text-[16px] leading-[1.65] font-semibold text-[#1a190e]">
                {city.testimonial.quote}
              </blockquote>
              <figcaption className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-[#6a6961]">
                <span className="font-bold text-[#1a190e]">{city.testimonial.author}</span>
                <span aria-hidden="true">·</span>
                <span>{city.testimonial.zone}</span>
                <span aria-hidden="true">·</span>
                <span>{city.testimonial.service}</span>
              </figcaption>
            </div>
          </div>
        </figure>
      </section>

      {/* Modulo 3: Competenza Locale (Normative, Permessi, Clima e Architettura) */}
      <section className="mt-10 sm:mt-12" aria-labelledby="competenza-locale-heading">
        <div className="rounded-[6px] border border-[#ccc094]/60 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2 text-[12px] font-bold text-[#6a6961]">
            <FileText className="h-4 w-4 text-[#1a190e]" strokeWidth={2} aria-hidden="true" />
            <span>Competenze tecniche e normative comunali</span>
          </div>
          <h2
            id="competenza-locale-heading"
            className="mt-2 text-balance text-[24px] font-extrabold leading-[1.2] text-[#1a190e] sm:text-[28px]"
          >
            {city.permitsHeading}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.7] text-[#312e1e]">
            {city.permitsNote}
          </p>
          <p className="mt-3 text-[13px] text-[#6a6961]">
            Fonte normativa di riferimento:{' '}
            <a
              href={city.permitsSourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-[#1a190e] underline underline-offset-[3px] hover:text-[#6a6961]"
            >
              <span>{city.permitsSourceLabel}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            </a>
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#ccc094]/40 pt-6 md:grid-cols-2">
            <div>
              <h3 className="text-[17px] font-bold text-[#1a190e]">
                Clima ed esposizione a {city.name}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#312e1e]">{city.climateNote}</p>
            </div>
            <div>
              <h3 className="text-[17px] font-bold text-[#1a190e]">
                Edifici e tipologie abitative locali
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#312e1e]">{city.architectureNote}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-[6px] bg-[#f5f5f5] p-6">
            <h3 className="text-[18px] font-bold text-[#1a190e]">Zone e quartieri serviti</h3>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {city.neighborhoods.map((area) => (
                <li key={area} className="flex items-center gap-2 text-[14px] font-semibold text-[#312e1e]">
                  <Check className="h-4 w-4 shrink-0 text-[#1a190e]" strokeWidth={2.5} aria-hidden="true" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[6px] bg-[#f5f5f5] p-6">
            <h3 className="text-[18px] font-bold text-[#1a190e]">Interventi più richiesti a {city.name}</h3>
            <ul className="mt-3 space-y-2">
              {city.popularServices.map((srv) => (
                <li key={srv} className="flex items-center gap-2 text-[14px] font-semibold text-[#312e1e]">
                  <Check className="h-4 w-4 shrink-0 text-[#1a190e]" strokeWidth={2.5} aria-hidden="true" />
                  <span>{srv}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Modulo 4: FAQ Locali (3 domande operative reali) */}
      <section className="mt-10 sm:mt-12 space-y-4" aria-labelledby="faq-locali-heading">
        <div>
          <p className="text-[12px] font-bold text-[#6a6961]">Risposte operative sul territorio</p>
          <h2
            id="faq-locali-heading"
            className="mt-1 text-balance text-[24px] font-extrabold text-[#1a190e] sm:text-[28px]"
          >
            Domande frequenti per {city.name}
          </h2>
        </div>

        <div className="space-y-4">
          {city.localFaq.map((faq) => (
            <div key={faq.question} className="rounded-[6px] border border-[#ccc094]/60 bg-white p-5 sm:p-6">
              <h3 className="text-[17px] font-bold leading-[1.35] text-[#1a190e]">{faq.question}</h3>
              <p className="mt-2 text-[14px] sm:text-[15px] leading-[1.65] text-[#312e1e]">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Modulo 5: Segnali E-E-A-T, Fonti Autorevoli & Coerenza GBP/NAP */}
      <section className="mt-10 sm:mt-12" aria-labelledby="eeat-fiducia-heading">
        <div className="rounded-[6px] border border-[#ccc094]/60 bg-[#f5f5f5] p-6 sm:p-8">
          <div className="flex items-center gap-2 text-[12px] font-bold text-[#6a6961]">
            <UserCheck className="h-4 w-4 text-[#1a190e]" strokeWidth={2} aria-hidden="true" />
            <span>Trasparenza editoriale, fonti svizzere e presenza locale</span>
          </div>
          <h2
            id="eeat-fiducia-heading"
            className="mt-1.5 text-balance text-[22px] font-extrabold text-[#1a190e] sm:text-[26px]"
          >
            Affidabilità tecnica e verifica delle fonti per {city.name}
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-[6px] border border-[#ccc094]/50 bg-white p-5">
              <h3 className="text-[16px] font-bold text-[#1a190e]">Autore e responsabilità tecnica</h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#312e1e]">
                Articolo redatto e verificato da <strong>{EDITORIAL_AUTHOR.name}</strong> —{' '}
                {EDITORIAL_AUTHOR.qualification}. {EDITORIAL_AUTHOR.experience}.
              </p>
              <p className="mt-2 text-[13px] text-[#6a6961]">
                Sede operativa: {EDITORIAL_AUTHOR.hqLocation} · Ultimo aggiornamento:{' '}
                <time dateTime={EDITORIAL_AUTHOR.updatedAt}>{EDITORIAL_AUTHOR.updatedLabel}</time>
              </p>
              <div className="mt-4 border-t border-[#ccc094]/40 pt-3">
                <p className="text-[13px] font-bold text-[#1a190e]">Fonti esterne autorevoli citate:</p>
                <ul className="mt-2 space-y-2">
                  {city.authoritativeSources.map((src) => (
                    <li key={src.label} className="text-[13px] leading-[1.5]">
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-[#1a190e] underline underline-offset-[2px] hover:text-[#6a6961]"
                      >
                        <span>{src.label}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                      </a>
                      <span className="block text-[#6a6961]">{src.description}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-[6px] border border-[#ccc094]/50 bg-white p-5">
              <h3 className="text-[16px] font-bold text-[#1a190e]">
                Area servita e riferimenti locali (NAP &amp; Directory Svizzere)
              </h3>
              <dl className="mt-2 space-y-2 text-[13px] leading-[1.55] text-[#312e1e]">
                <div>
                  <dt className="font-bold text-[#1a190e]">Categoria principale:</dt>
                  <dd>{city.gbpConfig.primaryCategory}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#1a190e]">Area servita coperta:</dt>
                  <dd>{city.gbpConfig.serviceArea}</dd>
                </div>
                <div>
                  <dt className="font-bold text-[#1a190e]">Identità NAP verificata:</dt>
                  <dd>
                    {city.gbpConfig.napEntity} · {city.gbpConfig.napLocation}
                  </dd>
                </div>
              </dl>
              <div className="mt-4 border-t border-[#ccc094]/40 pt-3">
                <p className="text-[13px] font-bold text-[#1a190e]">Directory svizzere di riferimento:</p>
                <ul className="mt-2 space-y-2">
                  {city.gbpConfig.directories.map((dir) => (
                    <li key={dir.name} className="text-[13px] leading-[1.5]">
                      <a
                        href={dir.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-[#1a190e] underline underline-offset-[2px] hover:text-[#6a6961]"
                      >
                        <span>{dir.name}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                      </a>
                      <span className="block text-[#6a6961]">{dir.purpose}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA finale + collegamenti interni alle altre guide locali ticinesi */}
      <section className="mt-10 rounded-[6px] bg-[#312e1e] p-6 text-[#fefdfc] sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-[20px] sm:text-[24px] font-extrabold text-[#fefdfc]">
              Devi installare finestre, tende o pergole a {city.name}?
            </h2>
            <p className="mt-1 text-[14px] text-[#fefdfc]/85">
              Invia la tua richiesta in 60 secondi: un tecnico della zona di {city.name} ti contatterà entro 24 ore lavorative.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onJumpToFormFromSubpage(city.name)}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-[4px] bg-[#ffde3c] px-5 py-2.5 text-[14px] font-bold text-[#1a190e] transition-colors duration-150 hover:bg-[#f2cf2a] cursor-pointer whitespace-nowrap"
          >
            <span>Richiedi preventivo a {city.name}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 border-t border-[#fefdfc]/15 pt-5">
          <p className="flex items-center gap-1.5 text-[12px] font-bold text-[#ffde3c]">
            <Compass className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Altre guide locali in Canton Ticino</span>
          </p>
          <div className="mt-2.5 flex flex-wrap gap-3">
            {otherCities.map((other) => (
              <a
                key={other.slug}
                href={`/${other.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/${other.slug}`);
                }}
                className="inline-flex min-h-[36px] items-center text-[13px] font-semibold text-[#fefdfc]/90 underline underline-offset-[3px] hover:text-[#ffde3c] whitespace-nowrap"
              >
                {other.name} (NPA {other.npaRange})
              </a>
            ))}
          </div>
        </div>
      </section>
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
          Hai domande su una richiesta inviata, vuoi segnalare un partner oppure collaborare come{' '}
          <a
            href="/per-installatori"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/per-installatori');
            }}
            className="font-bold text-[#1a190e] underline underline-offset-[3px] hover:text-[#6a6961]"
          >
            installatore in Canton Ticino
          </a>
          ? Scrivici usando i recapiti ufficiali qui sotto.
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
