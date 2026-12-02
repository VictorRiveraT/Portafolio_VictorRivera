import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolio';
import type { Locale } from '../types';

interface NavbarProps {
  locale: Locale;
  onToggleLocale: () => void;
  darkMode: boolean;
  onToggleDark: () => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'acerca', label: { es: 'Acerca', en: 'About' } },
  { id: 'desarrollo', label: { es: 'CV y Certs', en: 'CV & Certs' } },
  { id: 'proyectos', label: { es: 'Proyectos', en: 'Projects' } },
  { id: 'competencias', label: { es: 'Competencias', en: 'Soft Skills' } },
  { id: 'anexos', label: { es: 'Anexos', en: 'Annexes' } },
];

export function Navbar({
  locale,
  onToggleLocale,
  darkMode,
  onToggleDark,
  activeSection,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-white/10 dark:bg-[#070b14]/85">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#acerca"
          className="group flex items-center gap-2.5 text-slate-900 dark:text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 font-mono text-xs font-bold text-white transition-transform group-hover:scale-105 dark:bg-sky-500 dark:text-slate-950">
            {PROFILE.initials}
          </span>
          <span className="font-display text-sm font-bold tracking-tight">
            {PROFILE.shortName}
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 dark:bg-sky-500/15 dark:text-sky-300'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                }`}
              >
                {item.label[locale]}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLocale}
            className="inline-flex h-8 items-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 font-mono text-xs font-semibold text-slate-700 transition hover:border-blue-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-sky-400/60"
            title={locale === 'es' ? 'Switch to English' : 'Cambiar a Español'}
          >
            {locale === 'es' ? 'ES / EN' : 'EN / ES'}
          </button>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label={darkMode ? 'Activar modo claro' : 'Activar modo oscuro'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition hover:border-blue-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-sky-400/60"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Abrir menú"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 md:hidden dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden dark:border-white/10 dark:bg-[#070b14]">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 dark:bg-sky-500/15 dark:text-sky-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5'
                  }`}
                >
                  {item.label[locale]}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
