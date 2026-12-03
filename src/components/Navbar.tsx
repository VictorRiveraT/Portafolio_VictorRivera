import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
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
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <div className="mx-auto grid max-w-5xl grid-cols-2 items-center rounded-2xl border border-[#cfe3d8] bg-white/85 px-4 py-2.5 shadow-lg shadow-[#10b981]/6 backdrop-blur-xl md:grid-cols-[1fr_auto_1fr] dark:border-[#24362c] dark:bg-[#131d17]/85 dark:shadow-black/35">
        <a href="#acerca" className="group flex items-center gap-2.5 justify-self-start">
          <motion.span
            whileHover={{ rotate: [0, -10, 10, 0], scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 450, damping: 16 }}
            className="keycap flex h-9 w-9 items-center justify-center rounded-xl border border-[#34d399]/70 bg-gradient-to-br from-[#34d399] to-[#86efac] font-mono text-xs font-extrabold text-[#0b1510]"
          >
            {PROFILE.initials}
          </motion.span>
          <div className="leading-tight">
            <span className="flex items-center gap-1 font-display text-sm font-bold text-[#172820] dark:text-[#e2f1e8]">
              {PROFILE.shortName}
              <Sparkles className="h-3.5 w-3.5 text-[#059669] dark:text-[#6ee7b7]" />
            </span>
            <span className="block font-mono text-[10px] text-[#536e60] dark:text-[#88a896]">
              UPCH · ML & Arch
            </span>
          </div>
        </a>

        <nav
          className="hidden items-center justify-center gap-1 md:flex"
          aria-label="Navegación principal"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  isActive
                    ? 'text-[#0a1410]'
                    : 'text-[#486355] hover:text-[#172820] dark:text-[#a8c4b4] dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-[#34d399] to-[#86efac] shadow-sm"
                  />
                )}
                {item.label[locale]}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <button
            type="button"
            onClick={onToggleLocale}
            className="keycap inline-flex h-8 items-center rounded-xl border border-[#cfe3d8] bg-[#f5faf7] px-2.5 font-mono text-[11px] font-semibold text-[#1f362a] hover:border-[#34d399] dark:border-[#2e4538] dark:bg-[#19261e] dark:text-[#d6ece0] dark:hover:border-[#34d399]"
            title={locale === 'es' ? 'Switch to English' : 'Cambiar a Español'}
          >
            {locale === 'es' ? 'ES ✦ EN' : 'EN ✦ ES'}
          </button>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label={darkMode ? 'Activar modo claro' : 'Activar modo oscuro'}
            className="keycap inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#cfe3d8] bg-[#f5faf7] text-[#059669] hover:border-[#34d399] dark:border-[#2e4538] dark:bg-[#19261e] dark:text-[#fde68a] dark:hover:border-[#fde68a]"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Abrir menú"
            className="keycap inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#cfe3d8] bg-[#f5faf7] text-[#1f362a] md:hidden dark:border-[#2e4538] dark:bg-[#19261e] dark:text-[#d6ece0]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 24 }}
            className="mx-auto mt-2 max-w-5xl rounded-2xl border border-[#cfe3d8] bg-white/95 p-3 shadow-xl backdrop-blur-xl md:hidden dark:border-[#24362c] dark:bg-[#131d17]/95"
          >
            <nav className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3 py-2 text-center text-sm font-bold ${
                      isActive
                        ? 'bg-gradient-to-r from-[#34d399] to-[#86efac] text-[#0a1410]'
                        : 'text-[#486355] hover:bg-[#ebf5ef] dark:text-[#a8c4b4] dark:hover:bg-[#1d2c23]'
                    }`}
                  >
                    {item.label[locale]}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
