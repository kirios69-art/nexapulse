import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#chi-sono', label: 'Chi sono' },
  { href: '#servizi', label: 'Servizi' },
  { href: '#metodo', label: 'Metodo' },
  { href: '#faq', label: 'FAQ' },
] as const;

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D1D5DB]/80 bg-white/95 backdrop-blur-md transition-colors duration-200 dark:border-[#232B3B] dark:bg-[#0B0E14]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14213D] dark:text-white dark:focus-visible:outline-white"
        >
          NEXAPULSE
        </a>

        {/* Zone 2: 4 Clean Single-Line Nav Links */}
        <nav
          aria-label="Navigazione principale"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5563] dark:text-[#9CA3AF]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#111111] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14213D] dark:hover:text-white dark:focus-visible:outline-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contatti"
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#14213D] px-4 py-2 text-xs font-semibold tracking-wide text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E325C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E5E7EB] dark:focus-visible:outline-white"
          >
            Richiedi consulenza
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Chiudi menu di navigazione' : 'Apri menu di navigazione'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#D1D5DB] text-[#111111] transition-colors duration-150 hover:bg-[#F3F4F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14213D] md:hidden dark:border-[#262E3D] dark:text-white dark:hover:bg-[#171E2C] dark:focus-visible:outline-white"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#D1D5DB] bg-white px-6 py-4 md:hidden dark:border-[#232B3B] dark:bg-[#0B0E14]"
        >
          <nav aria-label="Navigazione mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center text-sm font-medium text-[#111111] transition-colors hover:text-[#14213D] dark:text-[#E5E7EB] dark:hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contatti"
              onClick={handleLinkClick}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#14213D] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1E325C] dark:bg-white dark:text-[#111111] dark:hover:bg-[#E5E7EB]"
            >
              Richiedi una consulenza
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
