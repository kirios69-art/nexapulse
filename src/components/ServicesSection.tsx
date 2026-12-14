import {
  ArrowUpRight,
  Compass,
  FileText,
  Lightbulb,
  Share2,
  Target,
  TrendingUp,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES, type ServiceItem } from '../data/nexapulseContent';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

function getServiceIcon(id: string) {
  switch (id) {
    case 'social-media-management':
      return Share2;
    case 'digital-marketing-strategy':
      return Compass;
    case 'advertising':
      return Target;
    case 'content-marketing':
      return FileText;
    case 'lead-generation':
      return TrendingUp;
    case 'consulenza-digitale':
    default:
      return Lightbulb;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const handleChoose = (service: ServiceItem) => {
    onSelectService(service.title);
    const contactEl = document.getElementById('contatti');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="servizi"
      className="border-b border-[#D1D5DB]/80 bg-white py-20 sm:py-24 dark:border-[#232B3B] dark:bg-[#0B0E14]"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#D1D5DB] pb-8 md:flex-row md:items-end dark:border-[#232B3B]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#14213D] uppercase dark:text-[#93C5FD]">
              Aree di Intervento
            </p>
            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Servizi progettati per trasformare la visibilità in opportunità commerciali.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
            Seleziona un servizio per avviare una valutazione strategica su misura
            per la tua azienda o attività professionale.
          </p>
        </div>

        {/* Asymmetric Bento Grid (2 Featured + 4 Standard) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, idx) => {
            const Icon = getServiceIcon(service.id);
            const colSpanClass = service.featured
              ? 'lg:col-span-3'
              : 'lg:col-span-3 xl:col-span-3';

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col justify-between rounded-lg border p-7 transition-colors duration-150 ${colSpanClass} ${
                  service.featured
                    ? 'border-[#14213D]/25 bg-[#F9FAFB] hover:border-[#14213D] dark:border-[#2C374C] dark:bg-[#111622] dark:hover:border-[#93C5FD]'
                    : 'border-[#D1D5DB] bg-white hover:border-[#14213D] dark:border-[#232B3B] dark:bg-[#0B0E14] dark:hover:border-[#93C5FD]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#D1D5DB] bg-white text-[#14213D] dark:border-[#2A3446] dark:bg-[#171E2C] dark:text-[#93C5FD]">
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-medium text-[#6B7280] tabular-nums dark:text-[#9CA3AF]">
                        {service.number}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-[#111111] dark:text-white">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base dark:text-[#B5BDCB]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#D1D5DB]/70 pt-5 dark:border-[#232B3B]">
                  <span className="text-xs font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                    {service.focus}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleChoose(service)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#14213D] whitespace-nowrap shrink-0 transition-colors hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D] dark:text-[#93C5FD] dark:focus-visible:outline-white"
                  >
                    <span>Richiedi informazioni</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
