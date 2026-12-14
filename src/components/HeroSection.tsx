import { ArrowRight, Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_INFO, HERO_METRICS } from '../data/nexapulseContent';
import { MonogramNP } from './MonogramNP';

interface HeroSectionProps {
  theme: 'light' | 'dark';
  onToggleTheme: (nextTheme: 'light' | 'dark') => void;
}

export function HeroSection({ theme, onToggleTheme }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="border-b border-[#D1D5DB]/80 bg-white dark:border-[#232B3B] dark:bg-[#0B0E14]"
    >
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:px-8 lg:pt-24 lg:pb-24">
        {/* Top Utility Line: Regional Marker & Optional Theme Switcher (outside Header) */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#D1D5DB]/60 pb-5 dark:border-[#232B3B]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-[#4B5563] dark:text-[#9CA3AF]">
            <span className="font-semibold text-[#14213D] dark:text-[#E5E7EB]">
              {BRAND_INFO.payoff}
            </span>
            <span aria-hidden="true">·</span>
            <span>Villa Carcina, Brescia</span>
            <span aria-hidden="true">·</span>
            <span>PMI e Professionisti</span>
          </div>

          {/* Clean Segmented Light / Dark Mode Switch */}
          <div
            role="group"
            aria-label="Seleziona tema visivo"
            className="inline-flex items-center gap-1 rounded-md border border-[#D1D5DB] bg-[#F9FAFB] p-1 dark:border-[#262E3D] dark:bg-[#111622]"
          >
            <button
              type="button"
              onClick={() => onToggleTheme('light')}
              aria-pressed={theme === 'light'}
              className={`inline-flex min-h-[32px] items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14213D] dark:focus-visible:outline-white ${
                theme === 'light'
                  ? 'bg-white text-[#111111] shadow-xs dark:bg-[#1F2937] dark:text-white'
                  : 'text-[#6B7280] hover:text-[#111111] dark:text-[#9CA3AF] dark:hover:text-white'
              }`}
            >
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Chiaro</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleTheme('dark')}
              aria-pressed={theme === 'dark'}
              className={`inline-flex min-h-[32px] items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#14213D] dark:focus-visible:outline-white ${
                theme === 'dark'
                  ? 'bg-white text-[#111111] shadow-xs dark:bg-[#1F2937] dark:text-white'
                  : 'text-[#6B7280] hover:text-[#111111] dark:text-[#9CA3AF] dark:hover:text-white'
              }`}
            >
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Scuro</span>
            </button>
          </div>
        </div>

        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <h1
              className="font-display max-w-2xl font-bold tracking-tight text-[#111111] dark:text-white"
              style={{
                fontSize: 'clamp(2.25rem, 4.1vw, 3.65rem)',
                lineHeight: 1.08,
                textWrap: 'balance',
              }}
            >
              Crescita digitale guidata dalla strategia.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg dark:text-[#B5BDCB]">
              Aiuto aziende, professionisti e attività locali a trasformare social
              media e marketing digitale in risultati concreti.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contatti"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#14213D] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E325C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E5E7EB] dark:focus-visible:outline-white"
              >
                <span>Richiedi una consulenza</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#servizi"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#D1D5DB] bg-white px-6 py-3 text-sm font-semibold text-[#111111] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#14213D] hover:bg-[#F9FAFB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D] dark:border-[#2A3446] dark:bg-[#111622] dark:text-white dark:hover:border-white dark:hover:bg-[#171E2C] dark:focus-visible:outline-white"
              >
                Scopri i servizi
              </a>
            </div>
          </motion.div>

          {/* Central Visual: NP Monogram */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex lg:col-span-5"
          >
            <MonogramNP className="w-full" />
          </motion.div>
        </div>

        {/* Full-Width 4-Column Strategic Strip Below Hero Split */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-[#D1D5DB] bg-[#D1D5DB] sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 dark:border-[#232B3B] dark:bg-[#232B3B]">
          {HERO_METRICS.map((item) => (
            <div
              key={item.index}
              className="bg-white p-6 dark:bg-[#0B0E14]"
            >
              <span className="font-mono text-xs font-medium tracking-wider text-[#14213D] tabular-nums dark:text-[#93C5FD]">
                {item.index}
              </span>
              <p className="mt-2 font-display text-sm font-semibold text-[#111111] dark:text-white">
                {item.label}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
