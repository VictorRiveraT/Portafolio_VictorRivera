import { MotionConfig } from 'framer-motion';
import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AnnexSection } from './components/AnnexSection';
import { DynamicBackground } from './components/DynamicBackground';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ProfessionalSection } from './components/ProfessionalSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SoftSkillsSection } from './components/SoftSkillsSection';
import type { Locale } from './types';

const SECTION_IDS = ['acerca', 'desarrollo', 'proyectos', 'competencias', 'anexos'];

export function App() {
  const [locale, setLocale] = useState<Locale>('es');
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState('acerca');

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#f3f8f5] text-[#172820] transition-colors duration-300 dark:bg-[#0c120f] dark:text-[#e2f1e8]">
        <DynamicBackground darkMode={darkMode} />

        <div className="relative z-10">
          <Navbar
            locale={locale}
            onToggleLocale={() => setLocale((prev) => (prev === 'es' ? 'en' : 'es'))}
            darkMode={darkMode}
            onToggleDark={() => setDarkMode((prev) => !prev)}
            activeSection={activeSection}
          />

          <main>
            <AboutSection locale={locale} />
            <ProfessionalSection locale={locale} />
            <ProjectsSection locale={locale} />
            <SoftSkillsSection locale={locale} />
            <AnnexSection locale={locale} />
          </main>

          <Footer locale={locale} />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
