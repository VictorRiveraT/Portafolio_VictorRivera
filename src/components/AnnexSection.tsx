import { AnimatePresence, motion } from 'framer-motion';
import {
  ExternalLink,
  Eye,
  FileText,
  Globe,
  HeartHandshake,
  Medal,
  Quote,
  Trophy,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { AWARDS, TESTIMONIALS } from '../data/portfolio';
import type { AwardItem, Locale } from '../types';

interface AnnexSectionProps {
  locale: Locale;
}

export function AnnexSection({ locale }: AnnexSectionProps) {
  const [selectedAward, setSelectedAward] = useState<AwardItem | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedAward(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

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
            {locale === 'es'
              ? 'Reconocimientos, Programas y Voluntariado'
              : 'Awards, Programs & Volunteer Work'}
          </h2>
          <p className="mx-auto mt-1.5 max-w-xl text-sm text-[#486355] dark:text-[#a2bfb0]">
            {locale === 'es'
              ? 'Haz clic en cualquier tarjeta para ver el diploma, medalla o constancia oficial.'
              : 'Click any card to inspect the official certificate, medal, or proof.'}
          </p>
        </motion.div>

        {/* Symmetric 2x2 Grid with Clickable Evidence Lightbox */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {AWARDS.map((award, idx) => {
            const Icon =
              award.type === 'program'
                ? Globe
                : award.type === 'international'
                  ? Medal
                  : award.type === 'national'
                    ? Trophy
                    : HeartHandshake;

            const badgeStyle =
              award.type === 'program'
                ? 'bg-[#34d399]/20 text-[#059669] dark:text-[#6ee7b7]'
                : award.type === 'international'
                  ? 'bg-[#fde68a]/25 text-[#a16207] dark:text-[#fde68a]'
                  : award.type === 'national'
                    ? 'bg-[#86efac]/25 text-[#15803d] dark:text-[#86efac]'
                    : 'bg-[#5eead4]/20 text-[#0d9488] dark:text-[#5eead4]';

            return (
              <motion.article
                key={award.id}
                role={award.evidenceUrl ? 'button' : undefined}
                tabIndex={award.evidenceUrl ? 0 : undefined}
                onClick={() => award.evidenceUrl && setSelectedAward(award)}
                onKeyDown={(event) => {
                  if (award.evidenceUrl && (event.key === 'Enter' || event.key === ' ')) {
                    event.preventDefault();
                    setSelectedAward(award);
                  }
                }}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.06, type: 'spring', stiffness: 320, damping: 22 }}
                whileHover={{ y: -5, scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#cfe3d8] bg-white/85 shadow-sm backdrop-blur-md transition-colors hover:border-[#34d399] hover:shadow-xl hover:shadow-[#34d399]/10 focus:outline-none focus:ring-2 focus:ring-[#34d399] dark:border-[#24362c] dark:bg-[#131d17]/85 dark:hover:border-[#34d399]/70"
              >
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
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

                  <h3 className="mt-1 font-display text-base font-extrabold leading-snug text-[#172820] transition-colors group-hover:text-[#059669] dark:text-white dark:group-hover:text-[#6ee7b7]">
                    {award.title[locale]}
                  </h3>

                  <p className="mt-1 text-xs font-semibold text-[#536e60] dark:text-[#88a896]">
                    {award.organization[locale]}
                  </p>

                  <p className="mt-2.5 mb-5 text-xs leading-relaxed text-[#486355] dark:text-[#b4d0c0]">
                    {award.description[locale]}
                  </p>

                  {award.evidenceUrl && (
                    <div className="mt-auto flex items-center justify-between border-t border-[#dfeee6] pt-3.5 text-xs dark:border-[#24362c]">
                      <span className="inline-flex items-center gap-1.5 font-bold text-[#059669] dark:text-[#6ee7b7]">
                        {award.evidenceType === 'pdf' ? (
                          <FileText className="h-3.5 w-3.5" />
                        ) : (
                          <Eye className="h-3.5 w-3.5" />
                        )}
                        {award.evidenceType === 'pdf'
                          ? locale === 'es'
                            ? 'Ver constancia (PDF)'
                            : 'View certificate (PDF)'
                          : locale === 'es'
                            ? 'Ver certificado / foto'
                            : 'View certificate / photo'}
                      </span>

                      <span className="keycap-chip rounded-lg border border-[#cfe3d8] bg-[#f6fbf8] px-2.5 py-1 font-mono text-[10px] font-bold text-[#1f362a] dark:border-[#2e4538] dark:bg-[#17241c] dark:text-[#d6ece0]">
                        {locale === 'es' ? 'Abrir' : 'Open'}
                      </span>
                    </div>
                  )}
                </div>
              </motion.article>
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

      {/* Evidence Lightbox Modal */}
      <AnimatePresence>
        {selectedAward && selectedAward.evidenceUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="award-modal-title"
            onClick={() => setSelectedAward(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 14 }}
              transition={{ type: 'spring', stiffness: 400, damping: 26 }}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#cfe3d8] bg-white p-5 shadow-2xl sm:p-6 dark:border-[#2e4538] dark:bg-[#131d17]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-bold text-[#059669] dark:text-[#6ee7b7]">
                    {selectedAward.distinction[locale]} · {selectedAward.year}
                  </p>
                  <h3
                    id="award-modal-title"
                    className="mt-1 font-display text-lg font-extrabold text-[#172820] sm:text-xl dark:text-white"
                  >
                    {selectedAward.title[locale]}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#536e60] dark:text-[#88a896]">
                    {selectedAward.organization[locale]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedAward(null)}
                  aria-label="Cerrar evidencia"
                  className="keycap inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#cfe3d8] bg-[#f6fbf8] text-[#1f362a] dark:border-[#2e4538] dark:bg-[#19261e] dark:text-[#e2f1e8]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 overflow-hidden rounded-2xl border border-[#dfeee6] bg-[#0c120f] dark:border-[#24362c]">
                {selectedAward.evidenceType === 'pdf' ? (
                  <iframe
                    src={selectedAward.evidenceUrl}
                    title={selectedAward.title[locale]}
                    className="h-[65vh] w-full"
                  />
                ) : (
                  <img
                    src={selectedAward.evidenceUrl}
                    alt={selectedAward.title[locale]}
                    className="max-h-[68vh] w-full object-contain"
                  />
                )}
              </div>

              <div className="mt-4 flex items-center justify-end gap-2.5">
                <a
                  href={selectedAward.evidenceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="keycap inline-flex items-center gap-1.5 rounded-xl border border-[#34d399] bg-gradient-to-r from-[#34d399] to-[#86efac] px-4 py-2 text-xs font-extrabold text-[#0a1410]"
                >
                  {locale === 'es' ? 'Abrir archivo original' : 'Open original file'}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedAward(null)}
                  className="keycap rounded-xl border border-[#cfe3d8] bg-white px-4 py-2 text-xs font-bold text-[#1f362a] dark:border-[#2e4538] dark:bg-[#17241c] dark:text-[#e2f1e8]"
                >
                  {locale === 'es' ? 'Cerrar' : 'Close'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
