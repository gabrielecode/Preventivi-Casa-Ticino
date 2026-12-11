import { useState } from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { PROCESS_STEPS } from '../data/landingData';

interface HowItWorksSectionProps {
  onJumpToForm: () => void;
}

function StepBlueprintGraphic({ stepIndex }: { stepIndex: number }) {
  const prefersReduced = useReducedMotion();

  if (stepIndex === 0) {
    return (
      <svg
        viewBox="0 0 360 130"
        className="w-full h-auto"
        role="img"
        aria-label="Schema fase 1: richiesta e pianificazione zona in Ticino"
      >
        <rect x="8" y="10" width="344" height="110" rx="4" fill="#fefdfc" stroke="#ccc094" />
        <line x1="36" y1="65" x2="324" y2="65" stroke="#ccc094" strokeWidth="1.5" strokeDasharray="4 4" />
        {[
          { x: 64, label: 'Mendrisio' },
          { x: 140, label: 'Lugano' },
          { x: 218, label: 'Locarno' },
          { x: 296, label: 'Bellinzona' },
        ].map((node, i) => (
          <g key={node.label}>
            <motion.circle
              cx={node.x}
              cy="65"
              r={i === 1 ? 9 : 6}
              fill={i === 1 ? '#ffde3c' : '#312e1e'}
              initial={prefersReduced ? false : { scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25, delay: i * 0.06, ease: [0.2, 0, 0, 1] }}
            />
            <text
              x={node.x}
              y="95"
              textAnchor="middle"
              fill="#1a190e"
              fontSize="11"
              fontWeight="700"
              fontFamily="Sarabun, sans-serif"
            >
              {node.label}
            </text>
          </g>
        ))}
        <text
          x="24"
          y="32"
          fill="#6a6961"
          fontSize="11"
          fontWeight="700"
          fontFamily="Sarabun, sans-serif"
        >
          RICHIESTE IN TUTTO IL CANTON TICINO
        </text>
      </svg>
    );
  }

  if (stepIndex === 1) {
    return (
      <svg
        viewBox="0 0 360 130"
        className="w-full h-auto"
        role="img"
        aria-label="Schema fase 2: sopralluogo e valutazione tecnica del vano"
      >
        <rect x="8" y="10" width="344" height="110" rx="4" fill="#fefdfc" stroke="#ccc094" />
        <rect x="74" y="30" width="108" height="72" fill="none" stroke="#1a190e" strokeWidth="2.5" />
        <rect x="84" y="40" width="88" height="52" fill="#f5f5f5" stroke="#6a6961" strokeWidth="1" />
        <line x1="128" y1="40" x2="128" y2="92" stroke="#1a190e" strokeWidth="1.5" />
        {/* Dimension arrows */}
        <line x1="74" y1="22" x2="182" y2="22" stroke="#1a190e" strokeWidth="1.5" />
        <line x1="74" y1="18" x2="74" y2="26" stroke="#1a190e" strokeWidth="1.5" />
        <line x1="182" y1="18" x2="182" y2="26" stroke="#1a190e" strokeWidth="1.5" />
        <rect x="208" y="36" width="122" height="22" rx="3" fill="#ffde3c" />
        <text
          x="269"
          y="51"
          textAnchor="middle"
          fill="#1a190e"
          fontSize="11"
          fontWeight="800"
          fontFamily="Sarabun, sans-serif"
        >
          SOPRALLUOGO
        </text>
        <text
          x="208"
          y="76"
          fill="#312e1e"
          fontSize="11"
          fontWeight="600"
          fontFamily="Sarabun, sans-serif"
        >
          Valutazione tecnica e
        </text>
        <text
          x="208"
          y="92"
          fill="#312e1e"
          fontSize="11"
          fontWeight="600"
          fontFamily="Sarabun, sans-serif"
        >
          verifica delle misure
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 130"
      className="w-full h-auto"
      role="img"
      aria-label="Schema fase 3: richiesta, sopralluogo e preventivo diretto"
    >
      <rect x="8" y="10" width="344" height="110" rx="4" fill="#fefdfc" stroke="#ccc094" />
      <rect x="34" y="34" width="76" height="62" rx="3" fill="#312e1e" />
      <text x="72" y="69" textAnchor="middle" fill="#fefdfc" fontSize="11" fontWeight="700" fontFamily="Sarabun, sans-serif">
        1. Richiesta
      </text>
      <rect x="142" y="34" width="76" height="62" rx="3" fill="#ffde3c" />
      <text x="180" y="69" textAnchor="middle" fill="#1a190e" fontSize="11" fontWeight="800" fontFamily="Sarabun, sans-serif">
        2. Sopralluogo
      </text>
      <rect x="250" y="34" width="76" height="62" rx="3" fill="#f5f5f5" stroke="#1a190e" strokeWidth="1.5" />
      <text x="288" y="69" textAnchor="middle" fill="#1a190e" fontSize="11" fontWeight="700" fontFamily="Sarabun, sans-serif">
        3. Preventivo
      </text>
      <line x1="112" y1="65" x2="138" y2="65" stroke="#1a190e" strokeWidth="2" />
      <line x1="220" y1="65" x2="246" y2="65" stroke="#1a190e" strokeWidth="2" />
    </svg>
  );
}

export function HowItWorksSection({ onJumpToForm }: HowItWorksSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const currentStep = PROCESS_STEPS[activeIndex];

  return (
    <section
      id="come-funziona"
      className="border-t border-[#ccc094]/40 bg-[#fefdfc] py-12 sm:py-[72px] lg:py-[88px]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="max-w-[660px]">
          <p className="text-[13px] font-bold tracking-[0.02em] text-[#6a6961]">
            Come funziona in Ticino
          </p>
          <h2 className="mt-2 text-balance text-[26px] min-[390px]:text-[28px] font-extrabold leading-[1.16] tracking-[-0.015em] text-[#1a190e] sm:text-[36px]">
            Dalla richiesta al preventivo in 1–2 giorni lavorativi, senza stress e zero impegno
          </h2>
        </div>

        <div className="mt-7 sm:mt-10 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Compact 3-col tab selector on mobile, stacked cards on lg+ */}
          <div
            className="grid grid-cols-3 gap-2 sm:gap-3 lg:flex lg:flex-col lg:justify-between lg:col-span-5"
            role="tablist"
            aria-label="Fasi del servizio"
          >
            {PROCESS_STEPS.map((step, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`relative flex w-full flex-col items-center justify-start gap-2 rounded-[4px] border p-2.5 text-center transition-colors duration-200 cursor-pointer sm:p-4 lg:flex-row lg:items-start lg:gap-4 lg:p-5 lg:text-left ${
                    isActive
                      ? 'border-[#1a190e] bg-[#f5f5f5]'
                      : 'border-[#ccc094]/60 bg-[#fefdfc] hover:bg-[#f5f5f5]/60'
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-[4px] text-[13px] sm:text-[14px] font-extrabold tabular-nums transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#ffde3c] text-[#1a190e]'
                        : 'bg-[#312e1e] text-[#fefdfc]'
                    }`}
                  >
                    {step.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[12px] min-[400px]:text-[13px] sm:text-[15px] lg:text-[18px] font-bold leading-[1.25] text-[#1a190e]">
                      {step.title}
                    </h3>
                    <p className="mt-1 hidden text-[14px] leading-[1.5] text-[#6a6961] lg:block">
                      {step.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Animated technical detail panel */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-[6px] bg-[#f5f5f5] p-5 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.number}
                  role="tabpanel"
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: 10 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, x: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -8 }}
                  transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
                >
                  <div className="flex items-center justify-between gap-4 border-b border-[#ccc094]/50 pb-4">
                    <div>
                      <span className="text-[13px] font-bold tracking-[0.02em] text-[#6a6961] tabular-nums">
                        Fase {currentStep.number}
                      </span>
                      <h3 className="mt-0.5 text-[21px] sm:text-[23px] font-extrabold leading-[1.25] text-[#1a190e]">
                        {currentStep.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 max-w-[60ch] text-[15.5px] sm:text-[16px] leading-[1.68] text-[#312e1e]">
                    {currentStep.description}
                  </p>

                  {/* Visual architectural schematic */}
                  <div className="mt-5">
                    <StepBlueprintGraphic stepIndex={activeIndex} />
                  </div>

                  <ul className="mt-5 space-y-3 max-w-[60ch]">
                    {currentStep.deliverables.map((item, idx) => (
                      <motion.li
                        key={item}
                        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                        animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.22,
                          delay: prefersReduced ? 0 : 0.06 + idx * 0.05,
                          ease: [0.2, 0, 0, 1],
                        }}
                        className="flex items-start gap-2.5 text-[14.5px] sm:text-[15px] leading-[1.6] text-[#1a190e]"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] bg-[#ffde3c]">
                          <Check className="h-3.5 w-3.5 text-[#1a190e]" strokeWidth={2.5} aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 flex flex-col gap-4 border-t border-[#ccc094]/50 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[14px] font-semibold leading-[1.5] text-[#312e1e]">
                  {currentStep.homeownerNote}
                </p>
                <motion.button
                  type="button"
                  onClick={onJumpToForm}
                  whileHover={prefersReduced ? undefined : { y: -1 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#ffde3c] px-5 py-2.5 text-[14px] sm:text-[15px] font-bold text-[#1a190e] shadow-[0_2px_6px_rgba(26,25,14,0.12)] transition-colors duration-200 hover:bg-[#f2cf2a] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Richiedi il sopralluogo gratuito</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
