import { motion } from 'framer-motion';
import { HeartHandshake, Medal, Quote, Trophy } from 'lucide-react';
import { AWARDS, TESTIMONIALS } from '../data/portfolio';
import type { Locale } from '../types';

interface AnnexSectionProps {
  locale: Locale;
}

export function AnnexSection({ locale }: AnnexSectionProps) {
  return (
    <section id="anexos" className="py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          className="text-center"
        >
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#059669] dark:text-[#6ee7b7]">
            ✦ 05 · {locale === 'es' ? 'Anexos' : 'Annexes'}
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#172820] sm:text-3xl dark:text-white">
            {locale === 'es' ? 'Reconocimientos y Voluntariado' : 'Awards & Volunteer Work'}
          </h2>
        </motion.div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {AWARDS.map((award, idx) => {
            const Icon =
              award.type === 'international'
                ? Medal
                : award.type === 'national'
                  ? Trophy
                  : HeartHandshake;

            const badgeStyle =
              award.type === 'international'
                ? 'bg-[#fde68a]/25 text-[#a16207] dark:text-[#fde68a]'
                : award.type === 'national'
                  ? 'bg-[#34d399]/20 text-[#059669] dark:text-[#6ee7b7]'
                  : 'bg-[#5eead4]/20 text-[#0d9488] dark:text-[#5eead4]';

            return (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.06, type: 'spring', stiffness: 320, damping: 22 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="flex flex-col rounded-3xl border border-[#cfe3d8] bg-white/85 p-5 shadow-sm backdrop-blur-md transition-colors hover:border-[#34d399] dark:border-[#24362c] dark:bg-[#131d17]/85 dark:hover:border-[#34d399]/70"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${badgeStyle}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="rounded-xl bg-[#ebf5ef] px-2.5 py-1 font-mono text-xs font-bold text-[#1f362a] dark:bg-[#1f3026] dark:text-[#d6ece0]">
                    {award.year}
                  </span>
                </div>

                <p className="mt-4 font-mono text-[10px] font-bold uppercase tracking-wider text-[#059669] dark:text-[#86efac]">
                  {award.distinction[locale]}
                </p>

                <h3 className="mt-1 font-display text-base font-extrabold leading-snug text-[#172820] dark:text-white">
                  {award.title[locale]}
                </h3>

                <p className="mt-1 text-xs font-semibold text-[#536e60] dark:text-[#88a896]">
                  {award.organization[locale]}
                </p>

                <p className="mt-2.5 text-xs leading-relaxed text-[#486355] dark:text-[#b4d0c0]">
                  {award.description[locale]}
                </p>
              </motion.div>
            );
          })}
        </div>

        {TESTIMONIALS.length > 0 && (
          <div className="mt-10">
            <h3 className="text-center font-display text-lg font-extrabold text-[#172820] dark:text-white">
              {locale === 'es' ? 'Testimonios' : 'Testimonials'}
            </h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="rounded-3xl border border-[#cfe3d8] bg-white/85 p-5 backdrop-blur-md dark:border-[#24362c] dark:bg-[#131d17]/85"
                >
                  <Quote className="h-5 w-5 text-[#34d399]" />
                  <p className="mt-2 text-sm leading-relaxed text-[#2f493c] italic dark:text-[#d6ece0]">
                    “{item.quote[locale]}”
                  </p>
                  <footer className="mt-3 border-t border-[#dfeee6] pt-2.5 dark:border-[#24362c]">
                    <p className="font-display text-xs font-bold text-[#172820] dark:text-white">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[#536e60] dark:text-[#88a896]">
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
