import { Moon, Sun } from 'lucide-react';
import { BRAND_INFO } from '../data/nexapulseContent';

interface FooterProps {
  theme: 'light' | 'dark';
  onToggleTheme: (nextTheme: 'light' | 'dark') => void;
}

export function Footer({ theme, onToggleTheme }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#D1D5DB] bg-white py-14 text-[#111111] dark:border-[#232B3B] dark:bg-[#0B0E14] dark:text-white">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#D1D5DB]/80 pb-12 md:grid-cols-12 dark:border-[#232B3B]">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <p className="font-display text-xl font-bold tracking-tight text-[#111111] dark:text-white">
              {BRAND_INFO.name}
            </p>
            <p className="mt-2 text-xs font-semibold tracking-wider text-[#14213D] dark:text-[#93C5FD]">
              {BRAND_INFO.payoff}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#4B5563] dark:text-[#9CA3AF]">
              Consulenza strategica di Digital Marketing, Social Media
              Management e Lead Generation a Brescia e provincia.
            </p>
          </div>

          {/* Direct Info */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-[#6B7280] uppercase dark:text-[#9CA3AF]">
              Riferimenti
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#374151] dark:text-[#CBD5E1]">
              <li className="font-semibold text-[#111111] dark:text-white">
                {BRAND_INFO.founder}
              </li>
              <li>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="hover:underline"
                >
                  {BRAND_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND_INFO.phoneHref}
                  className="font-mono tabular-nums hover:underline"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BRAND_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {BRAND_INFO.website}
                </a>
              </li>
              <li className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
                {BRAND_INFO.fullAddress}
              </li>
            </ul>
          </div>

          {/* Navigation & Theme Toggle */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-[#6B7280] uppercase dark:text-[#9CA3AF]">
              Sezioni
            </p>
            <nav
              aria-label="Navigazione footer"
              className="mt-4 flex flex-col gap-2 text-sm text-[#4B5563] dark:text-[#9CA3AF]"
            >
              <a href="#chi-sono" className="hover:text-[#111111] dark:hover:text-white">
                Chi sono
              </a>
              <a href="#servizi" className="hover:text-[#111111] dark:hover:text-white">
                Servizi
              </a>
              <a href="#perche-scegliermi" className="hover:text-[#111111] dark:hover:text-white">
                Perché scegliermi
              </a>
              <a href="#metodo" className="hover:text-[#111111] dark:hover:text-white">
                Processo di lavoro
              </a>
              <a href="#faq" className="hover:text-[#111111] dark:hover:text-white">
                FAQ
              </a>
              <a href="#contatti" className="hover:text-[#111111] dark:hover:text-white">
                Contatti
              </a>
            </nav>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-[#6B7280] dark:text-[#9CA3AF]">
            © {currentYear} {BRAND_INFO.name} · {BRAND_INFO.founder} · Villa Carcina (BS)
          </p>

          <button
            type="button"
            onClick={() => onToggleTheme(theme === 'light' ? 'dark' : 'light')}
            className="inline-flex min-h-[36px] items-center gap-2 rounded-md border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-1.5 text-xs font-medium text-[#111111] whitespace-nowrap transition-colors hover:border-[#14213D] dark:border-[#262E3D] dark:bg-[#111622] dark:text-white dark:hover:border-white"
          >
            {theme === 'light' ? (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Attiva modalità scura</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Attiva modalità chiara</span>
              </>
            )}
          </button>
        </div>
      </div>
    </footer>
  );
}
