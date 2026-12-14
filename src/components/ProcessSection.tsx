import { useState } from 'react';
import { Check } from 'lucide-react';
import { PROCESS_STEPS } from '../data/nexapulseContent';

export function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = PROCESS_STEPS[activeIndex];

  return (
    <section
      id="metodo"
      className="border-b border-[#D1D5DB]/80 bg-white py-20 sm:py-24 dark:border-[#232B3B] dark:bg-[#0B0E14]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#14213D] uppercase dark:text-[#93C5FD]">
            Processo di Lavoro
          </p>
          <h2
            className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            Un metodo in quattro fasi, dall&apos;analisi alla scala dei risultati.
          </h2>
        </div>

        {/* 4 Interactive Step Tabs */}
        <div
          role="tablist"
          aria-label="Fasi del processo di lavoro"
          className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PROCESS_STEPS.map((step, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={step.number}
                type="button"
                role="tab"
                id={`process-tab-${step.number}`}
                aria-selected={isSelected}
                aria-controls={`process-panel-${step.number}`}
                onClick={() => setActiveIndex(index)}
                className={`flex min-h-[84px] flex-col items-start justify-between rounded-lg border p-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D] dark:focus-visible:outline-white ${
                  isSelected
                    ? 'border-[#14213D] bg-[#14213D] text-white dark:border-white dark:bg-white dark:text-[#111111]'
                    : 'border-[#D1D5DB] bg-[#F9FAFB] text-[#111111] hover:border-[#14213D]/60 dark:border-[#262E3D] dark:bg-[#111622] dark:text-white dark:hover:border-white/50'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-medium tabular-nums ${
                      isSelected
                        ? 'text-[#D1D5DB] dark:text-[#4B5563]'
                        : 'text-[#6B7280] dark:text-[#9CA3AF]'
                    }`}
                  >
                    Step {step.number}
                  </span>
                  <span
                    className={`text-xs ${
                      isSelected
                        ? 'text-[#D1D5DB] dark:text-[#4B5563]'
                        : 'text-[#6B7280] dark:text-[#9CA3AF]'
                    }`}
                  >
                    {step.timeframe}
                  </span>
                </div>
                <span className="mt-3 font-display text-lg font-semibold">
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail Panel */}
        <div
          role="tabpanel"
          id={`process-panel-${currentStep.number}`}
          aria-labelledby={`process-tab-${currentStep.number}`}
          className="mt-6 rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] p-7 sm:p-10 dark:border-[#262E3D] dark:bg-[#111622]"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                <span className="font-mono font-semibold text-[#14213D] tabular-nums dark:text-[#93C5FD]">
                  Fase {currentStep.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentStep.timeframe}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#111111] dark:text-white">
                {currentStep.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#374151] dark:text-[#CBD5E1]">
                {currentStep.summary}
              </p>
            </div>

            <div className="border-t border-[#D1D5DB] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 dark:border-[#262E3D]">
              <p className="text-xs font-semibold tracking-wider text-[#6B7280] uppercase dark:text-[#9CA3AF]">
                Attività e Deliverable
              </p>
              <ul className="mt-4 space-y-3">
                {currentStep.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#111111] dark:text-[#E5E7EB]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#14213D] dark:text-[#93C5FD]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
