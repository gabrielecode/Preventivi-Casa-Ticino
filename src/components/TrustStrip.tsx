import { Compass, Ruler, Wrench, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

const TRUST_ITEMS = [
  {
    icon: Compass,
    label: 'Ricontatto entro 1-2 giorni lavorativi',
  },
  {
    icon: Ruler,
    label: 'Installatori partner selezionati in Ticino',
  },
  {
    icon: Wrench,
    label: 'Sopralluogo e preventivo gratuito in CHF',
  },
  {
    icon: ShieldCheck,
    label: 'Garanzia svizzera · Zero impegno',
  },
];

export function TrustStrip() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-label="Garanzie operative"
      className="border-y border-[#ccc094]/40 bg-[#fefdfc] py-7 sm:py-8"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {TRUST_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.3,
                  delay: prefersReduced ? 0 : idx * 0.06,
                  ease: [0.2, 0, 0, 1],
                }}
                className="flex flex-col items-center text-center"
              >
                <Icon
                  className="h-10 w-10 text-[#ffde3c]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <p className="mt-2.5 max-w-[24ch] text-balance text-[14px] sm:text-[14.5px] font-bold leading-[1.4] text-[#1a190e]">
                  {item.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
