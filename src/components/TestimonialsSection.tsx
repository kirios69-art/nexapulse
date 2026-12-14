import { TESTIMONIAL_SLOTS } from '../data/nexapulseContent';

export function TestimonialsSection() {
  return (
    <section
      id="testimonianze"
      className="border-b border-[#D1D5DB]/80 bg-[#F9FAFB] py-20 sm:py-24 dark:border-[#232B3B] dark:bg-[#0F141E]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#D1D5DB] pb-8 md:flex-row md:items-end dark:border-[#232B3B]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#14213D] uppercase dark:text-[#93C5FD]">
              Riscontri Clienti
            </p>
            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Testimonianze e casi studio.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
            Sezione predisposta per raccogliere le recensioni verificate e i
            risultati documentati dei clienti seguiti da NEXAPULSE.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIAL_SLOTS.map((slot, index) => (
            <article
              key={slot.id}
              className="flex flex-col justify-between rounded-lg border border-dashed border-[#D1D5DB] bg-white p-7 dark:border-[#2E384B] dark:bg-[#111622]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                  <span className="font-mono tabular-nums">
                    0{index + 1} · {slot.sector}
                  </span>
                  <span>{slot.location}</span>
                </div>

                <blockquote className="mt-5 text-sm leading-relaxed text-[#4B5563] italic dark:text-[#B5BDCB]">
                  &ldquo;{slot.quotePlaceholder}&rdquo;
                </blockquote>
              </div>

              <div className="mt-7 border-t border-[#D1D5DB]/70 pt-5 dark:border-[#232B3B]">
                <p className="font-display text-sm font-semibold text-[#111111] dark:text-white">
                  {slot.authorPlaceholder}
                </p>
                <p className="mt-1 text-xs font-medium text-[#14213D] dark:text-[#93C5FD]">
                  {slot.outcomePlaceholder}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
