import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/nexapulseContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-b border-[#D1D5DB]/80 bg-white py-20 sm:py-24 dark:border-[#232B3B] dark:bg-[#0B0E14]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-[#14213D] uppercase dark:text-[#93C5FD]">
              Domande Frequenti
            </p>
            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Chiarezza su tempi, costi e modalità operative.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
              Risposte essenziali prima di iniziare una collaborazione con
              NEXAPULSE. Per esigenze specifiche puoi scrivere direttamente dal
              modulo qui sotto.
            </p>
          </div>

          <div className="divide-y divide-[#D1D5DB] border-y border-[#D1D5DB] lg:col-span-8 dark:divide-[#232B3B] dark:border-[#232B3B]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      id={`faq-trigger-${item.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => toggleItem(item.id)}
                      className="flex min-h-[64px] w-full items-center justify-between gap-6 py-5 text-left transition-colors duration-150 hover:text-[#14213D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D] dark:hover:text-[#93C5FD] dark:focus-visible:outline-white"
                    >
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                        <span className="font-mono text-xs font-medium text-[#6B7280] shrink-0 dark:text-[#9CA3AF]">
                          {item.topic}
                        </span>
                        <span className="font-display text-base font-semibold text-[#111111] sm:text-lg dark:text-white">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#4B5563] transition-transform duration-200 dark:text-[#9CA3AF] ${
                          isOpen ? 'rotate-180 text-[#14213D] dark:text-white' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${item.id}`}
                      className="pb-6 pr-8 text-sm leading-relaxed text-[#4B5563] sm:text-base dark:text-[#B5BDCB]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
