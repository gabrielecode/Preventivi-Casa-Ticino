import { useState } from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { FAQ_ITEMS } from '../data/landingData';

interface FaqSectionProps {
  onJumpToForm: () => void;
}

export function FaqSection({ onJumpToForm }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="domande"
      className="border-t border-[#ccc094]/40 bg-[#f5f5f5] py-12 sm:py-[72px] lg:py-[88px]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left column */}
          <div className="lg:col-span-4">
            <p className="text-[13px] font-bold tracking-[0.02em] text-[#6a6961]">
              Domande frequenti
            </p>
            <h2 className="mt-2 text-balance text-[26px] min-[390px]:text-[28px] font-extrabold leading-[1.16] tracking-[-0.015em] text-[#1a190e] sm:text-[36px]">
              Tutto quello che devi sapere prima di ristrutturare in Ticino
            </h2>
            <p className="mt-3.5 max-w-[42ch] text-[15.5px] leading-[1.68] text-[#312e1e]">
              Qui trovi risposte chiare su tempi, incentivi cantonali e garanzie svizzere. Se la tua
              casa si trova in un nucleo storico, indicalo nelle note del modulo.
            </p>
            <motion.button
              type="button"
              onClick={onJumpToForm}
              whileHover={prefersReduced ? undefined : { y: -1 }}
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
              className="mt-6 inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2 rounded-[4px] bg-[#ffde3c] px-5 sm:px-6 py-2.5 text-[14px] sm:text-[15px] font-bold text-[#1a190e] shadow-[0_2px_6px_rgba(26,25,14,0.12)] transition-colors duration-200 hover:bg-[#f2cf2a] cursor-pointer"
            >
              <span>Richiedi il tuo preventivo gratuito</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </motion.button>
          </div>

          {/* Right column: Accordion */}
          <div className="space-y-3 lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-[4px] bg-white shadow-[0_2px_8px_rgba(26,25,14,0.06)]"
                >
                  <h3 className="m-0">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left cursor-pointer"
                    >
                      <span className="text-[16.5px] sm:text-[17.5px] font-bold leading-[1.38] text-[#1a190e]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#1a190e] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                        animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
                        className="border-t border-[#ccc094]/40 px-5 sm:px-6 py-4 sm:py-5"
                      >
                        <p className="max-w-[64ch] text-[15px] leading-[1.7] text-[#312e1e]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
