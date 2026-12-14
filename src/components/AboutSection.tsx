import { useState } from 'react';
import { motion } from 'motion/react';
import { BRAND_INFO } from '../data/nexapulseContent';

const STUDIO_IMAGE_URL = '/src/assets/images/nexapulse_studio_desk_1797280914812.jpg';

export function AboutSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="chi-sono"
      className="border-b border-[#D1D5DB]/80 bg-[#F9FAFB] py-20 sm:py-24 dark:border-[#232B3B] dark:bg-[#0F141E]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Studio Visual (4:3) with Resilient CSS/SVG Fallback */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-lg border border-[#D1D5DB] bg-[#ECEFF4] dark:border-[#262E3D] dark:bg-[#151C2A]">
              {!imageError ? (
                <img
                  src={STUDIO_IMAGE_URL}
                  alt="Studio di consulenza strategica NEXAPULSE di Andrea Finessi a Villa Carcina, Brescia"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImageError(true)}
                  className="aspect-[4/3] h-full w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[4/3] h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#14213D] to-[#0B0E14] p-8 text-center text-white">
                  <span className="font-display text-3xl font-bold tracking-tight">NP</span>
                  <span className="mt-2 text-xs tracking-wide text-[#D1D5DB]">
                    Studio NEXAPULSE · Villa Carcina (BS)
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Editorial Copy & Credentials */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-xs font-semibold tracking-wider text-[#14213D] uppercase dark:text-[#93C5FD]">
              Fondatore &amp; Consulente
            </p>

            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Chi c&apos;è dietro NEXAPULSE
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#374151] sm:text-lg dark:text-[#CBD5E1]">
              Sono Andrea Finessi, Digital Marketing Specialist e Social Media
              Manager. Affianco aziende e professionisti nello sviluppo di
              strategie digitali, nella gestione dei social media e nella
              creazione di sistemi di acquisizione clienti orientati ai
              risultati.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base dark:text-[#9CA3AF]">
              Ogni collaborazione parte da un principio chiaro: gli strumenti
              funzionano solo quando rispondono a una direzione strategica
              precisa. Che si tratti di consolidare il posizionamento di una PMI
              bresciana o di strutturare campagne di lead generation ad alta
              conversione, l&apos;obiettivo resta sempre misurabile in termini di
              contatti qualificati e crescita sostenibile.
            </p>

            {/* Unboxed Metadata Strip */}
            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#D1D5DB] pt-6 sm:grid-cols-3 dark:border-[#262E3D]">
              <div>
                <p className="text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                  Direzione Strategica
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-[#111111] dark:text-white">
                  {BRAND_INFO.founder}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                  Sede Operativa
                </p>
                <p className="mt-1 font-display text-sm font-semibold text-[#111111] dark:text-white">
                  Villa Carcina (BS)
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                  Contatto Diretto
                </p>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="mt-1 inline-block font-display text-sm font-semibold text-[#14213D] hover:underline dark:text-[#93C5FD]"
                >
                  {BRAND_INFO.email}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
