import { HeartHandshake, Medal, Quote, Trophy } from 'lucide-react';
import { AWARDS, TESTIMONIALS } from '../data/portfolio';
import type { Locale } from '../types';

interface AnnexSectionProps {
  locale: Locale;
}

export function AnnexSection({ locale }: AnnexSectionProps) {
  return (
    <section id="anexos" className="py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-sky-400">
            05 · {locale === 'es' ? 'Anexos' : 'Annexes'}
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {locale === 'es'
              ? 'Reconocimientos y Voluntariado'
              : 'Awards & Volunteer Work'}
          </h2>
        </div>

        {/* Compact Awards Grid */}
        <div className="mt-7 grid gap-5 lg:grid-cols-3">
          {AWARDS.map((award) => {
            const Icon =
              award.type === 'international'
                ? Medal
                : award.type === 'national'
                  ? Trophy
                  : HeartHandshake;

            const iconBadgeClass =
              award.type === 'international'
                ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                : award.type === 'national'
                  ? 'bg-sky-500/15 text-blue-600 dark:text-sky-300'
                  : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300';

            return (
              <div
                key={award.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-400 dark:border-white/10 dark:bg-[#0d1323] dark:hover:border-sky-400/50"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconBadgeClass}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-300">
                    {award.year}
                  </span>
                </div>

                <p className="mt-3.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                  {award.distinction[locale]}
                </p>

                <h3 className="mt-1 font-display text-base font-bold leading-snug text-slate-900 dark:text-white">
                  {award.title[locale]}
                </h3>

                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {award.organization[locale]}
                </p>

                <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {award.description[locale]}
                </p>
              </div>
            );
          })}
        </div>

        {/* Optional Testimonials */}
        {TESTIMONIALS.length > 0 && (
          <div className="mt-10">
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {locale === 'es' ? 'Testimonios' : 'Testimonials'}
            </h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#0d1323]"
                >
                  <Quote className="h-5 w-5 text-sky-400/50" />
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 italic dark:text-slate-300">
                    “{item.quote[locale]}”
                  </p>
                  <footer className="mt-3 border-t border-slate-100 pt-2.5 dark:border-white/10">
                    <p className="font-display text-xs font-bold text-slate-900 dark:text-white">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {item.role[locale]}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
