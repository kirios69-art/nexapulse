import { motion } from 'motion/react';
import { WHY_CHOOSE_PILLARS } from '../data/nexapulseContent';

export function WhyChooseSection() {
  return (
    <section
      id="perche-scegliermi"
      className="border-b border-[#D1D5DB]/80 bg-[#14213D] py-20 text-white sm:py-24 dark:border-[#232B3B] dark:bg-[#111622]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky Editorial Lead */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#D1D5DB] uppercase dark:text-[#93C5FD]">
              Posizionamento
            </p>
            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Perché scegliere NEXAPULSE per la tua crescita digitale.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#D1D5DB]">
              Lavorare con un consulente verticale significa evitare dispersione
              di budget, attività scollegate e report incomprensibili. Ogni
              intervento risponde a una logica di ritorno concreto.
            </p>
          </div>

          {/* 4 Distinctive Pillars in Hairline 2x2 Grid */}
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-white/15 bg-white/15 sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between bg-[#14213D] p-7 sm:p-8 dark:bg-[#111622]"
              >
                <div>
                  <span className="font-mono text-xs font-medium tracking-wider text-[#93C5FD] tabular-nums">
                    {pillar.number}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#D1D5DB]">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
