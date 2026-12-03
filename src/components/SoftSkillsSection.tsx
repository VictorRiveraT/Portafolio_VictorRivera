import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Compass, Sparkles, Users } from 'lucide-react';
import { useState } from 'react';
import { SOFT_SKILLS, SOFT_SKILLS_INTRO, STAR_EXAMPLES } from '../data/portfolio';
import type { Locale } from '../types';

interface SoftSkillsSectionProps {
  locale: Locale;
}

const ICONS = {
  users: Users,
  compass: Compass,
  clock: Clock,
  sparkles: Sparkles,
};

const SKILL_ACCENTS = [
  'bg-[#34d399]/20 text-[#059669] dark:text-[#6ee7b7]',
  'bg-[#5eead4]/20 text-[#0d9488] dark:text-[#5eead4]',
  'bg-[#86efac]/25 text-[#15803d] dark:text-[#86efac]',
  'bg-[#fde68a]/25 text-[#a16207] dark:text-[#fde68a]',
];

export function SoftSkillsSection({ locale }: SoftSkillsSectionProps) {
  const [activeExample, setActiveExample] = useState(0);
  const currentExample = STAR_EXAMPLES[activeExample];

  return (
    <section id="competencias" className="py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          className="text-center"
        >
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#059669] dark:text-[#6ee7b7]">
            ✦ 04 · {locale === 'es' ? 'Competencias Blandas' : 'Soft Skills'}
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#172820] sm:text-3xl dark:text-white">
            {locale === 'es'
              ? 'Habilidades Interpersonales y Casos Prácticos'
              : 'Interpersonal Skills & Practical Cases'}
          </h2>
          <p className="mx-auto mt-1.5 max-w-2xl text-sm text-[#486355] dark:text-[#a2bfb0]">
            {SOFT_SKILLS_INTRO[locale]}
          </p>
        </motion.div>

        {/* Symmetric 4-card Reflection Row */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SOFT_SKILLS.map((skill, idx) => {
            const Icon = ICONS[skill.icon];
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.05, type: 'spring', stiffness: 320, damping: 22 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="flex flex-col rounded-3xl border border-[#cfe3d8] bg-white/85 p-5 shadow-sm backdrop-blur-md dark:border-[#24362c] dark:bg-[#131d17]/85"
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${SKILL_ACCENTS[idx % SKILL_ACCENTS.length]}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="mt-3 font-display text-sm font-bold text-[#172820] dark:text-white">
                  {skill.name[locale]}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#486355] dark:text-[#a2bfb0]">
                  {skill.reflection[locale]}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive STAR Case Study */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          className="mt-8 rounded-3xl border border-[#cfe3d8] bg-white/85 p-6 shadow-sm backdrop-blur-md dark:border-[#24362c] dark:bg-[#131d17]/85"
        >
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#059669] dark:text-[#6ee7b7]">
                {locale === 'es' ? 'Ejemplo Práctico · Método STAR' : 'Practical Example · STAR Method'}
              </span>
              <h3 className="mt-1 font-display text-lg font-extrabold text-[#172820] dark:text-white">
                {currentExample.contextTitle[locale]}
              </h3>
            </div>

            <div className="inline-flex flex-wrap justify-center gap-1 rounded-2xl border border-[#d8eae0] bg-[#eff8f3] p-1 dark:border-[#24362c] dark:bg-[#0c120f]">
              {STAR_EXAMPLES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveExample(idx)}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    activeExample === idx
                      ? 'text-[#0a1410]'
                      : 'text-[#536e60] hover:text-[#172820] dark:text-[#88a896] dark:hover:text-white'
                  }`}
                >
                  {activeExample === idx && (
                    <motion.span
                      layoutId="star-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#34d399] to-[#86efac]"
                    />
                  )}
                  <span className="relative z-10">{item.shortLabel[locale]}</span>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.dl
              key={activeExample}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
            >
              <div className="rounded-2xl border border-[#dfeee6] bg-[#f6fbf8] p-4 dark:border-[#24362c] dark:bg-[#0d1410]/75">
                <dt className="font-mono text-[11px] font-bold uppercase text-[#059669] dark:text-[#6ee7b7]">
                  {locale === 'es' ? 'S · Situación' : 'S · Situation'}
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-[#2f493c] dark:text-[#b4d0c0]">
                  {currentExample.situation[locale]}
                </dd>
              </div>

              <div className="rounded-2xl border border-[#dfeee6] bg-[#f6fbf8] p-4 dark:border-[#24362c] dark:bg-[#0d1410]/75">
                <dt className="font-mono text-[11px] font-bold uppercase text-[#0d9488] dark:text-[#5eead4]">
                  {locale === 'es' ? 'T · Tarea' : 'T · Task'}
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-[#2f493c] dark:text-[#b4d0c0]">
                  {currentExample.task[locale]}
                </dd>
              </div>

              <div className="rounded-2xl border border-[#dfeee6] bg-[#f6fbf8] p-4 dark:border-[#24362c] dark:bg-[#0d1410]/75">
                <dt className="font-mono text-[11px] font-bold uppercase text-[#15803d] dark:text-[#86efac]">
                  {locale === 'es' ? 'A · Acción' : 'A · Action'}
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-[#2f493c] dark:text-[#b4d0c0]">
                  {currentExample.action[locale]}
                </dd>
              </div>

              <div className="rounded-2xl border border-[#34d399]/40 bg-[#34d399]/15 p-4">
                <dt className="font-mono text-[11px] font-bold uppercase text-[#047857] dark:text-[#a7f3d0]">
                  {locale === 'es' ? 'R · Resultado' : 'R · Result'}
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-[#172820] dark:text-[#e2f1e8]">
                  {currentExample.result[locale]}
                </dd>
              </div>
            </motion.dl>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
