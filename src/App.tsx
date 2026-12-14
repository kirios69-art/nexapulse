/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyChooseSection } from './components/WhyChooseSection';

type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'light';
  }
  try {
    const saved = window.localStorage.getItem('nexapulse-theme');
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [selectedService, setSelectedService] = useState<string>('');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    try {
      window.localStorage.setItem('nexapulse-theme', theme);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [theme]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#111111] transition-colors duration-200 dark:bg-[#0B0E14] dark:text-[#F3F4F6]">
        <a
          href="#contenuto-principale"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#14213D] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Vai al contenuto principale
        </a>

        <Navbar />

        <main id="contenuto-principale">
          <HeroSection theme={theme} onToggleTheme={setTheme} />
          <AboutSection />
          <ServicesSection onSelectService={setSelectedService} />
          <WhyChooseSection />
          <ProcessSection />
          <TestimonialsSection />
          <FaqSection />
          <ContactSection
            selectedService={selectedService}
            onClearSelectedService={() => setSelectedService('')}
          />
        </main>

        <Footer theme={theme} onToggleTheme={setTheme} />
      </div>
    </MotionConfig>
  );
}
