import {
  ArrowLeft,
  Check,
  Mail,
  MapPin,
  ShieldCheck,
  PhoneCall,
  Briefcase,
} from 'lucide-react';

interface InstallerPageProps {
  onNavigate: (path: string) => void;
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

export function InstallerPage({ onNavigate }: InstallerPageProps) {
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

        <h1 className="mt-3 text-balance text-[26px] min-[390px]:text-[30px] font-extrabold leading-[1.14] tracking-[-0.01em] sm:text-[40px]">
          Ricevi richieste di preventivo qualificate in Ticino
        </h1>

        <p className="mt-4 max-w-[68ch] text-[15px] sm:text-[16px] leading-[1.65] text-[#fefdfc]/92">
          Collabora con Preventivi Casa Ticino per ricevere richieste reali da proprietari di casa,
          amministratori e imprese edili che cercano installatori locali di finestre, serramenti,
          persiane, tende da sole e pergole.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-4">
          <a
            href={MAILTO_HREF}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#ffde3c] px-5 py-2.5 text-[14px] sm:text-[15px] font-bold text-[#1a190e] transition-colors duration-150 hover:bg-[#f2cf2a] whitespace-nowrap"
          >
            <Mail className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Candidati via e-mail</span>
          </a>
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
                <h3 className="mt-4 text-[18px] font-bold leading-[1.3] text-[#1a190e]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#312e1e]">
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
          <p className="text-[12px] font-bold text-[#6a6961]">Candidatura semplice</p>
          <h2
            id="requisiti-candidatura-heading"
            className="mt-1 text-balance text-[24px] font-extrabold leading-[1.2] text-[#1a190e] sm:text-[28px]"
          >
            Cosa serve per candidarsi
          </h2>
          <p className="mt-2 max-w-[68ch] text-[15px] leading-[1.65] text-[#312e1e]">
            Non serve compilare moduli lunghi: ti basta inviarci una breve e-mail con questi quattro
            dati essenziali per valutare la copertura nella tua area.
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {REQUIREMENTS.map((req) => (
              <li
                key={req.label}
                className="flex items-start gap-3 rounded-[6px] border border-[#ccc094]/40 bg-[#f5f5f5] p-4"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1a190e]"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[15px] font-bold text-[#1a190e]">{req.label}</p>
                  <p className="mt-1 text-[14px] leading-[1.55] text-[#312e1e]">{req.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA finale */}
      <section className="mt-10 rounded-[6px] bg-[#312e1e] p-6 text-[#fefdfc] sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-[20px] sm:text-[24px] font-extrabold text-[#fefdfc]">
              Pronto a ricevere nuove richieste nella tua zona?
            </h2>
            <p className="mt-1 text-[14px] text-[#fefdfc]/85">
              Clicca sul pulsante per aprire la tua e-mail già precompilata verso{' '}
              <span className="font-semibold text-[#ffde3c]">info@sititicino.ch</span>.
            </p>
          </div>
          <a
            href={MAILTO_HREF}
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-[4px] bg-[#ffde3c] px-5 py-2.5 text-[14px] font-bold text-[#1a190e] transition-colors duration-150 hover:bg-[#f2cf2a] whitespace-nowrap"
          >
            <Mail className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            <span>Candidati via e-mail</span>
          </a>
        </div>
      </section>
    </article>
  );
}
