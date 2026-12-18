import { useState } from 'react';
import {
  ShieldCheck,
  ExternalLink,
  MapPin,
  Share2,
  Check,
  UserCheck,
  ArrowRight,
  Briefcase,
} from 'lucide-react';
import { SIA_STANDARDS, TECHNICAL_SPECS, TICINO_CITIES } from '../data/localPagesData';
import { SITE_URL } from '../config';

interface TrustAndZonesSectionProps {
  onNavigate: (path: string) => void;
  onJumpToForm: () => void;
}

export function TrustAndZonesSection({
  onNavigate,
  onJumpToForm,
}: TrustAndZonesSectionProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl = `${SITE_URL}/`;
  const shareText =
    'Preventivi Casa Ticino: finestre, serramenti, persiane, tende e pergole con sopralluogo gratuito. Ti ricontattiamo entro 1-2 giorni lavorativi.';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback ignored in restricted contexts
    }
  };

  return (
    <section
      id="normative-e-zone"
      className="border-t border-[#ccc094]/40 bg-[#fefdfc] py-12 sm:py-[64px] lg:py-[80px]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 space-y-12 sm:space-y-14">
        {/* 1. Normative svizzere SIA & Citazioni autorevoli */}
        <div>
          <div className="max-w-[700px]">
            <p className="text-[13px] font-bold tracking-[0.02em] text-[#6a6961]">
              Qualità certificata e normative svizzere
            </p>
            <h2 className="mt-2 text-balance text-[26px] min-[390px]:text-[28px] font-extrabold leading-[1.16] tracking-[-0.015em] text-[#1a190e] sm:text-[36px]">
              Standard SIA, VKF e incentivi Canton Ticino
            </h2>
            <p className="mt-3.5 max-w-[62ch] text-[15.5px] sm:text-[16px] leading-[1.68] text-[#312e1e]">
              Ogni installatore partner opera nel pieno rispetto delle norme edilizie svizzere. Qui
              sotto trovi i riferimenti tecnici ufficiali e i tempi medi di esecuzione in Ticino.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SIA_STANDARDS.map((item) => (
              <article
                key={item.code}
                className="flex flex-col justify-between rounded-[6px] border border-[#ccc094]/60 bg-[#f5f5f5] p-5 sm:p-6"
              >
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[12.5px] font-bold tracking-[0.02em] text-[#6a6961]">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#1a190e]" strokeWidth={2} aria-hidden="true" />
                    <span>{item.code}</span>
                  </p>
                  <h3 className="mt-2 text-[17.5px] font-bold leading-[1.3] text-[#1a190e]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.62] text-[#312e1e]">
                    {item.description}
                  </p>
                </div>
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[36px] items-center gap-1.5 text-[13.5px] font-semibold text-[#1a190e] underline underline-offset-[3px] hover:text-[#6a6961]"
                >
                  <span>{item.sourceLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>

          {/* 2A. Mobile-first stacked cards (no horizontal scroll on phones) */}
          <div className="mt-6 space-y-3 md:hidden">
            {TECHNICAL_SPECS.map((row) => (
              <div
                key={row.service}
                className="rounded-[6px] border border-[#ccc094]/60 bg-white p-4.5 text-[14px]"
              >
                <p className="text-[16px] font-extrabold leading-[1.3] text-[#1a190e]">
                  {row.service}
                </p>
                <dl className="mt-3 space-y-2 border-t border-[#ccc094]/35 pt-3 text-[13.5px] leading-[1.45] text-[#312e1e]">
                  <div className="grid grid-cols-[84px_1fr] gap-x-3">
                    <dt className="font-bold text-[#6a6961]">Norma</dt>
                    <dd className="font-medium tabular-nums">{row.standard}</dd>
                  </div>
                  <div className="grid grid-cols-[84px_1fr] gap-x-3">
                    <dt className="font-bold text-[#6a6961]">Tempi</dt>
                    <dd className="font-medium tabular-nums">{row.leadTime}</dd>
                  </div>
                  <div className="grid grid-cols-[84px_1fr] gap-x-3">
                    <dt className="font-bold text-[#6a6961]">Incentivi</dt>
                    <dd className="font-medium">{row.incentive}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          {/* 2B. Desktop comparison table (md+) */}
          <div className="mt-8 hidden md:block overflow-hidden rounded-[6px] border border-[#ccc094]/60 bg-white">
            <table className="w-full border-collapse text-left text-[14.5px] leading-[1.55]">
              <caption className="sr-only">
                Riepilogo norme svizzere, tempi medi di posa e incentivi in Canton Ticino
              </caption>
              <thead>
                <tr className="border-b border-[#ccc094]/50 bg-[#312e1e] text-[#fefdfc]">
                  <th scope="col" className="px-5 py-3.5 font-bold">
                    Intervento
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-bold">
                    Norma / Standard
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-bold">
                    Tempi medi in Ticino
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-bold">
                    Incentivi / Aspetti fiscali
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ccc094]/40 text-[#1a190e]">
                {TECHNICAL_SPECS.map((row) => (
                  <tr key={row.service} className="align-top hover:bg-[#f5f5f5]/60">
                    <td className="px-5 py-3.5 font-bold">{row.service}</td>
                    <td className="px-5 py-3.5 text-[#312e1e] tabular-nums">{row.standard}</td>
                    <td className="px-5 py-3.5 text-[#312e1e] tabular-nums">{row.leadTime}</td>
                    <td className="px-5 py-3.5 text-[#312e1e]">{row.incentive}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 3. Zone coperte e Pagine Locali reali per città */}
        <div className="border-t border-[#ccc094]/40 pt-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[13px] font-bold tracking-[0.02em] text-[#6a6961]">
                Copertura Canton Ticino
              </p>
              <h2 className="mt-1.5 text-balance text-[26px] min-[390px]:text-[28px] font-extrabold leading-[1.18] tracking-[-0.015em] text-[#1a190e] sm:text-[32px]">
                Guide e preventivi locali per città e distretto
              </h2>
            </div>
            <button
              type="button"
              onClick={onJumpToForm}
              className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#ffde3c] px-4 text-[14px] font-bold text-[#1a190e] hover:bg-[#f2cf2a] cursor-pointer"
            >
              <span>Richiedi sopralluogo nella tua zona</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 min-[420px]:grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-5">
            {TICINO_CITIES.map((city) => (
              <a
                key={city.slug}
                href={`/${city.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/${city.slug}`);
                }}
                className="group flex flex-col justify-between rounded-[6px] border border-[#ccc094]/60 bg-[#f5f5f5] p-4 transition-colors duration-150 hover:border-[#1a190e] hover:bg-white"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[#6a6961] tabular-nums">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1a190e]" strokeWidth={2} aria-hidden="true" />
                    <span>NPA {city.npaRange}</span>
                  </div>
                  <h3 className="mt-1.5 text-[18px] font-extrabold leading-[1.25] text-[#1a190e] group-hover:underline">
                    {city.name}
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-[1.5] text-[#6a6961]">{city.region}</p>
                </div>
                <span className="mt-3.5 inline-flex items-center gap-1 text-[13px] font-bold text-[#1a190e]">
                  <span>Dettagli e permessi</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* 4. Byline Autore, Date pubblicazione/aggiornamento e Share */}
        <div className="flex flex-col gap-5 rounded-[6px] border border-[#ccc094]/60 bg-[#f5f5f5] p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#312e1e] text-[#ffde3c]">
              <UserCheck className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </div>
            <div className="max-w-[62ch] space-y-1 text-[14px] leading-[1.58] text-[#312e1e]">
              <p>
                <strong className="font-bold text-[#1a190e]">
                  Redazione tecnica: Gabriele Sestito
                </strong>{' '}
                · Coordinatore rete artigiani Ticino (Connect &amp; Create, 6834 Morbio Inferiore)
              </p>
              <p className="text-[13px] text-[#6a6961]">
                Contenuti verificati sulle direttive{' '}
                <a
                  href="/termini-di-servizio"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/termini-di-servizio');
                  }}
                  className="font-semibold text-[#1a190e] underline underline-offset-[2px] hover:text-[#6a6961]"
                >
                  editoriali e di trasparenza
                </a>
                <span aria-hidden="true"> · </span>
                Pubblicato il <time dateTime="2026-06-01">1 giugno 2026</time>
                <span aria-hidden="true"> · </span>
                Aggiornato il <time dateTime="2026-12-07">7 dicembre 2026</time>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span className="inline-flex w-full sm:w-auto items-center gap-1.5 text-[13px] font-bold tracking-[0.01em] text-[#6a6961]">
              <Share2 className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              Condividi:
            </span>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center rounded-[4px] border border-[#ccc094] bg-white px-3.5 text-[13px] font-semibold text-[#1a190e] hover:bg-[#fefdfc]"
            >
              WhatsApp
            </a>
            <a
              href={`mailto:?subject=${encodeURIComponent('Preventivi Casa Ticino')}&body=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`}
              className="inline-flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center rounded-[4px] border border-[#ccc094] bg-white px-3.5 text-[13px] font-semibold text-[#1a190e] hover:bg-[#fefdfc]"
            >
              Email
            </a>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center gap-1.5 rounded-[4px] border border-[#ccc094] bg-white px-3.5 text-[13px] font-semibold text-[#1a190e] hover:bg-[#fefdfc] cursor-pointer"
            >
              {copied && <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />}
              <span>{copied ? 'Copiato' : 'Copia link'}</span>
            </button>
          </div>
        </div>

        {/* 5. Banner per installatori */}
        <div className="flex flex-col gap-4 rounded-[6px] bg-[#312e1e] p-5 text-[#fefdfc] sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#ffde3c] text-[#1a190e]">
              <Briefcase className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </div>
            <div className="max-w-[58ch]">
              <p className="text-[16px] sm:text-[17px] font-bold leading-[1.35] text-[#fefdfc]">
                Sei un installatore in Ticino? Candidati per ricevere richieste di preventivo
              </p>
              <p className="mt-1.5 text-[14px] leading-[1.58] text-[#fefdfc]/85">
                Collabora con il nostro portale per coprire le tue zone tra Lugano, Bellinzona,
                Locarno, Mendrisio e Chiasso.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/per-installatori')}
            className="inline-flex min-h-[44px] w-full sm:w-auto shrink-0 items-center justify-center gap-2 rounded-[4px] bg-[#ffde3c] px-4 py-2 text-[14px] font-bold text-[#1a190e] transition-colors duration-150 hover:bg-[#f2cf2a] cursor-pointer whitespace-nowrap"
          >
            <span>Scopri come candidarti</span>
            <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
