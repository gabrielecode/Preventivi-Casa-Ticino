import { MapPin, ArrowDown } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { HERO_IMAGE, SERVICE_OPTIONS, type ServiceOptionId } from '../data/landingData';
import { QuoteForm } from './QuoteForm';

interface HeroSectionProps {
  selectedService: ServiceOptionId;
  onServiceChange: (service: ServiceOptionId) => void;
  prefillCity?: string;
  cityTrigger?: number;
  focusTrigger: number;
  phoneFocusTrigger: number;
  onOpenPrivacy: () => void;
}

export function HeroSection({
  selectedService,
  onServiceChange,
  prefillCity,
  cityTrigger,
  focusTrigger,
  phoneFocusTrigger,
  onOpenPrivacy,
}: HeroSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#312e1e] py-8 sm:py-14 lg:min-h-[82vh] lg:flex lg:items-center lg:py-16"
    >
      {/* Ambient motion layer: subtle slow architectural photograph drift */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={prefersReduced ? undefined : { scale: [1, 1.035, 1] }}
        transition={
          prefersReduced
            ? undefined
            : { duration: 24, repeat: Infinity, ease: 'easeInOut' }
        }
        className="absolute inset-0"
      >
        <img
          src={HERO_IMAGE}
          alt="Villa moderna nel Canton Ticino con finestre isolanti, persiane e pergola bioclimatica su misura"
          width={1376}
          height={768}
          fetchPriority="high"
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Deep olive-black measured scrim ensuring crisp contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#312e1e]/88 via-[#312e1e]/72 to-[#312e1e]/60"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Value proposition & quick service selector */}
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
            className="flex min-w-0 flex-col justify-center lg:col-span-7"
          >
            {/* Unboxed locality marker */}
            <div className="mb-3.5 inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] sm:text-[14px] font-semibold tracking-[0.01em] text-[#fefdfc]/90">
              <MapPin className="h-4 w-4 shrink-0 text-[#ffde3c]" strokeWidth={2} aria-hidden="true" />
              <span>Canton Ticino</span>
              <span aria-hidden="true" className="text-[#ccc094]">
                ·
              </span>
              <span>Lugano, Bellinzona, Locarno, Mendrisio e Chiasso</span>
            </div>

            <h1 className="max-w-[620px] text-balance text-[30px] min-[390px]:text-[34px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#fefdfc] sm:text-[46px] lg:text-[54px]">
              Finestre, serramenti, persiane, tende e pergole in Canton Ticino
            </h1>

            <p className="mt-4 sm:mt-5 max-w-[54ch] text-[16px] sm:text-[17px] font-normal leading-[1.68] text-[#fefdfc]/92">
              Riduci i costi di riscaldamento e migliora il comfort di casa. Ti ricontattiamo entro
              1–2 giorni lavorativi per un preventivo gratuito da installatori partner selezionati,
              senza impegno.
            </p>

            {/* Quick interactive service pre-selection infinite carousel */}
            <div className="mt-6 sm:mt-7 min-w-0">
              <p className="mb-2.5 text-[13px] font-semibold tracking-[0.01em] text-[#ccc094]">
                Seleziona l’intervento nel modulo
              </p>
              <div
                role="group"
                aria-label="Tipo di servizio"
                className="services-marquee-viewport relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_16px,black_calc(100%-16px),transparent)]"
              >
                <div className="animate-services-marquee flex w-max items-center">
                  {[0, 1].map((copyIndex) => (
                    <div
                      key={copyIndex}
                      aria-hidden={copyIndex === 1 || undefined}
                      className="flex shrink-0 items-center gap-2 pr-2"
                    >
                      {SERVICE_OPTIONS.filter(
                        (service) => service !== 'Altro / più interventi'
                      ).map((service) => {
                        const isActive = selectedService === service;
                        const pillClasses = `inline-flex min-h-[44px] items-center rounded-[4px] border px-3.5 text-[14px] font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 ${
                          isActive
                            ? 'border-[#ffde3c] bg-[#ffde3c] text-[#1a190e]'
                            : 'border-[#ccc094]/60 bg-[#312e1e]/75 text-[#fefdfc] hover:border-[#ffde3c]'
                        }`;

                        if (copyIndex === 1) {
                          return (
                            <span key={`${copyIndex}-${service}`} className={pillClasses}>
                              {service}
                            </span>
                          );
                        }

                        return (
                          <button
                            key={`${copyIndex}-${service}`}
                            type="button"
                            onClick={() => onServiceChange(service)}
                            aria-pressed={isActive}
                            className={`${pillClasses} cursor-pointer`}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 hidden sm:flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] leading-[1.5] text-[#fefdfc]/88">
              <a
                href="#come-funziona"
                className="inline-flex items-center gap-1.5 font-semibold text-[#ffde3c] underline underline-offset-[3px] hover:text-[#f2cf2a]"
              >
                <span>Come funziona in 3 fasi</span>
                <ArrowDown className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-[#ccc094]/70">
                ·
              </span>
              <span>Sopralluogo gratuito e zero impegno</span>
            </div>
          </motion.div>

          {/* Right column: Lead capture quote form */}
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18, x: 6 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, x: 0 }}
            transition={{ duration: 0.48, delay: 0.08, ease: [0.2, 0, 0, 1] }}
            className="flex flex-col justify-center lg:col-span-5"
          >
            <QuoteForm
              selectedService={selectedService}
              onServiceChange={onServiceChange}
              prefillCity={prefillCity}
              cityTrigger={cityTrigger}
              focusTrigger={focusTrigger}
              phoneFocusTrigger={phoneFocusTrigger}
              onOpenPrivacy={onOpenPrivacy}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
