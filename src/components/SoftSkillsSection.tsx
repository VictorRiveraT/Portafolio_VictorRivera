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

export function SoftSkillsSection({ locale }: SoftSkillsSectionProps) {
  const [activeExample, setActiveExample] = useState(0);
  const currentExample = STAR_EXAMPLES[activeExample];

  return (
    <section
      id="competencias"
      className="border-b border-slate-200/80 bg-slate-100/50 py-14 sm:py-18 dark:border-white/10 dark:bg-[#0a0f1d]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-sky-400">
            04 · {locale === 'es' ? 'Competencias Blandas' : 'Soft Skills'}
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {locale === 'es'
              ? 'Habilidades Interpersonales y Casos Prácticos'
              : 'Interpersonal Skills & Practical Cases'}
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {SOFT_SKILLS_INTRO[locale]}
          </p>
        </div>

        {/* Compact 4-card Reflection Strip */}
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SOFT_SKILLS.map((skill) => {
            const Icon = ICONS[skill.icon];
            return (
              <div
                key={skill.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-[#0d1323]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-sky-500/15 dark:text-sky-400">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="mt-3 font-display text-sm font-bold text-slate-900 dark:text-white">
                  {skill.name[locale]}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {skill.reflection[locale]}
                </p>
              </div>
            );
          })}
        </div>

        {/* Interactive STAR Case Selector */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0d1323]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                {locale === 'es' ? 'Ejemplo Práctico · Método STAR' : 'Practical Example · STAR Method'}
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                {currentExample.contextTitle[locale]}
              </h3>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-950/80">
              {STAR_EXAMPLES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveExample(idx)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    activeExample === idx
                      ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {item.shortLabel[locale]}
                </button>
              ))}
            </div>
          </div>

          <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-white/5 dark:bg-white/[0.03]">
              <dt className="font-mono text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                {locale === 'es' ? 'S · Situación' : 'S · Situation'}
              </dt>
              <dd className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {currentExample.situation[locale]}
              </dd>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-white/5 dark:bg-white/[0.03]">
              <dt className="font-mono text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                {locale === 'es' ? 'T · Tarea' : 'T · Task'}
              </dt>
              <dd className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {currentExample.task[locale]}
              </dd>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-white/5 dark:bg-white/[0.03]">
              <dt className="font-mono text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                {locale === 'es' ? 'A · Acción' : 'A · Action'}
              </dt>
              <dd className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {currentExample.action[locale]}
              </dd>
            </div>

            <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 p-4">
              <dt className="font-mono text-[11px] font-semibold uppercase text-sky-800 dark:text-sky-300">
                {locale === 'es' ? 'R · Resultado' : 'R · Result'}
              </dt>
              <dd className="mt-1.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                {currentExample.result[locale]}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
