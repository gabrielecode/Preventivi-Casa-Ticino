import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  PhoneCall,
  Check,
  ImageOff,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  CRAFTSMAN_IMAGE,
  SERVICES,
  type ServiceOptionId,
} from '../data/landingData';

interface ServicesBandProps {
  selectedService: ServiceOptionId;
  onSelectServiceAndJump: (service: ServiceOptionId) => void;
  onJumpToPhone: () => void;
}

export function ServicesBand({
  selectedService,
  onSelectServiceAndJump,
  onJumpToPhone,
}: ServicesBandProps) {
  const prefersReduced = useReducedMotion();
  const [expandedId, setExpandedId] = useState<ServiceOptionId | null>(
    'Serramenti e finestre'
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section id="servizi" className="bg-[#f5f5f5] py-12 sm:py-[72px] lg:py-[88px]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Two-column split: main column first in DOM for h2 -> h3 hierarchy, visually placed right on desktop */}
        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Main Column (8 columns, visually right on desktop) */}
          <div className="lg:order-2 lg:col-span-8">
            <p className="text-[13px] font-bold tracking-[0.02em] text-[#6a6961]">
              Servizi e posa su misura in Canton Ticino
            </p>
            <h2 className="mt-2 max-w-[26ch] text-balance text-[26px] min-[390px]:text-[28px] font-extrabold leading-[1.16] tracking-[-0.015em] text-[#1a190e] sm:text-[36px]">
              Finestre, serramenti, persiane, lamelle a pacco, tende e pergole
            </h2>

            <p className="mt-3.5 max-w-[62ch] text-[15.5px] sm:text-[16px] leading-[1.68] text-[#312e1e]">
              Riduci i consumi di riscaldamento e proteggi la casa dal rumore. Ricevi un’offerta
              diretta da installatori partner selezionati in Ticino, che verificano anche gli
              incentivi cantonali disponibili.
            </p>

            {/* Vertical stack of service rows */}
            <div className="mt-7 space-y-4">
              {SERVICES.map((service, idx) => {
                const isExpanded = expandedId === service.id;
                const isSelected = selectedService === service.id;

                return (
                  <motion.article
                    key={service.id}
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                    whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.3,
                      delay: prefersReduced ? 0 : idx * 0.05,
                      ease: [0.2, 0, 0, 1],
                    }}
                    className="rounded-[4px] bg-white p-5 sm:p-6 shadow-[0_2px_8px_rgba(26,25,14,0.08)]"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
                      {/* Full-width 16:9 on mobile, 72x72px square thumbnail on sm+ */}
                      <div className="aspect-[16/9] w-full sm:aspect-square sm:h-[76px] sm:w-[76px] shrink-0 overflow-hidden rounded-[4px] bg-[#312e1e]">
                        {failedImages[service.id] ? (
                          <div className="flex h-full w-full items-center justify-center text-[#ccc094]">
                            <ImageOff className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                          </div>
                        ) : (
                          <img
                            src={service.image}
                            alt={service.imageAlt}
                            width={service.imageWidth}
                            height={service.imageHeight}
                            loading={idx < 2 ? 'eager' : 'lazy'}
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={() => markImageFailed(service.id)}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h3 className="text-[19px] sm:text-[20px] font-bold leading-[1.3] text-[#1a190e]">
                            {service.title}
                          </h3>
                        </div>
                        <p className="mt-2 max-w-[62ch] text-[15px] leading-[1.65] text-[#312e1e]">
                          {service.summary}
                        </p>

                        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                          <motion.button
                            type="button"
                            onClick={() => onSelectServiceAndJump(service.id)}
                            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                            transition={{ duration: 0.14, ease: [0.2, 0, 0, 1] }}
                            className={`inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-[4px] px-4 text-[14px] font-bold transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                              isSelected
                                ? 'bg-[#1a190e] text-[#ffde3c]'
                                : 'bg-[#ffde3c] text-[#1a190e] hover:bg-[#f2cf2a]'
                            }`}
                          >
                            {isSelected && (
                              <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
                            )}
                            <span>
                              {isSelected ? 'Selezionato nel modulo' : 'Richiedi preventivo gratuito'}
                            </span>
                          </motion.button>

                          <button
                            type="button"
                            onClick={() =>
                              setExpandedId(isExpanded ? null : service.id)
                            }
                            aria-expanded={isExpanded}
                            className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-[4px] border border-[#ccc094] bg-white px-3.5 text-[13px] font-semibold text-[#1a190e] transition-colors duration-200 hover:bg-[#f5f5f5] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>{isExpanded ? 'Chiudi vantaggi' : 'Vantaggi e specifiche'}</span>
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-200 ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                              strokeWidth={2}
                              aria-hidden="true"
                            />
                          </button>
                        </div>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={
                                prefersReduced
                                  ? { opacity: 0 }
                                  : { opacity: 0, y: -6 }
                              }
                              animate={
                                prefersReduced
                                  ? { opacity: 1 }
                                  : { opacity: 1, y: 0 }
                              }
                              exit={
                                prefersReduced
                                  ? { opacity: 0 }
                                  : { opacity: 0, y: -4 }
                              }
                              transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
                              className="mt-4 border-t border-[#ccc094]/40 pt-4"
                            >
                              <ul className="space-y-2.5 max-w-[62ch]">
                                {service.details.map((detail) => (
                                  <li
                                    key={detail}
                                    className="flex items-start gap-2.5 text-[14.5px] leading-[1.58] text-[#312e1e]"
                                  >
                                    <Check
                                      className="mt-1 h-4 w-4 shrink-0 text-[#1a190e]"
                                      strokeWidth={2.5}
                                      aria-hidden="true"
                                    />
                                    <span>{detail}</span>
                                  </li>
                                ))}
                              </ul>
                              <p className="mt-3.5 border-t border-[#ccc094]/30 pt-3 text-[13.5px] leading-[1.55] text-[#6a6961]">
                                <strong className="font-bold text-[#1a190e]">Indicato per:</strong>{' '}
                                {service.idealFor}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>

          {/* Left Rail (4 columns, visually left on desktop) */}
          <aside className="lg:order-1 lg:col-span-4 space-y-6">
            <div className="overflow-hidden rounded-[6px] bg-[#312e1e]">
              {failedImages.craftsman ? (
                <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-[#312e1e] p-6 text-center text-[#ccc094]">
                  <ImageOff className="h-7 w-7" strokeWidth={2} aria-hidden="true" />
                  <span className="text-[13px] font-semibold">
                    Installatori partner selezionati in Ticino
                  </span>
                </div>
              ) : (
                <img
                  src={CRAFTSMAN_IMAGE}
                  alt="Installatore partner selezionato durante il rilievo misure per finestre e persiane a Lugano, Canton Ticino"
                  width={1200}
                  height={896}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => markImageFailed('craftsman')}
                  className="aspect-[4/3] w-full object-cover"
                />
              )}
            </div>

            <div className="rounded-[6px] bg-white p-6 shadow-[0_2px_8px_rgba(26,25,14,0.08)]">
              <h3 className="text-[19px] font-bold leading-[1.3] text-[#1a190e]">
                Preventivo gratuito da un artigiano del Ticino
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-[#312e1e]">
                Risparmia tempo e denaro. Inoltriamo la richiesta a installatori partner selezionati
                nella tua zona: ti ricontattiamo entro 1–2 giorni lavorativi per il sopralluogo
                gratuito.
              </p>

              <div className="mt-5 space-y-3">
                <motion.button
                  type="button"
                  onClick={() => onSelectServiceAndJump(selectedService)}
                  whileHover={prefersReduced ? undefined : { y: -1 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
                  className="flex h-[56px] w-full items-center justify-center gap-2 rounded-[4px] bg-[#ffde3c] px-5 text-[15px] font-bold text-[#1a190e] shadow-[0_2px_6px_rgba(26,25,14,0.12)] transition-colors duration-200 hover:bg-[#f2cf2a] hover:shadow-[0_4px_12px_rgba(26,25,14,0.16)] cursor-pointer"
                >
                  <span>Richiedi il tuo preventivo gratuito</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                </motion.button>

                <motion.button
                  type="button"
                  onClick={onJumpToPhone}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.14, ease: [0.2, 0, 0, 1] }}
                  className="flex h-[52px] w-full items-center justify-center gap-2 rounded-[4px] border border-[#ccc094] bg-white px-5 text-[15px] font-semibold text-[#1a190e] transition-colors duration-200 hover:bg-[#f5f5f5] cursor-pointer"
                >
                  <PhoneCall className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span>Fatti richiamare gratuitamente</span>
                </motion.button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
