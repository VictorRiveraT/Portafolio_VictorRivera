import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Languages,
  Linkedin,
} from 'lucide-react';
import { useState } from 'react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  LANGUAGES,
  PROFILE,
  TECH_STACK,
} from '../data/portfolio';
import type { Locale } from '../types';

interface ProfessionalSectionProps {
  locale: Locale;
}

type ProTab = 'summary' | 'certs' | 'pdf';

export function ProfessionalSection({ locale }: ProfessionalSectionProps) {
  const [activeTab, setActiveTab] = useState<ProTab>('summary');
  const [pdfLang, setPdfLang] = useState<Locale>(locale);

  const previewUrl = pdfLang === 'en' ? PROFILE.cvEnPath : PROFILE.cvEsPath;

  const tabs: { id: ProTab; label: { es: string; en: string } }[] = [
    { id: 'summary', label: { es: 'Perfil y Stack', en: 'Profile & Stack' } },
    {
      id: 'certs',
      label: {
        es: `Certificaciones (${CERTIFICATIONS.length})`,
        en: `Certifications (${CERTIFICATIONS.length})`,
      },
    },
    { id: 'pdf', label: { es: 'Ver CV en PDF', en: 'Preview PDF CV' } },
  ];

  return (
    <section id="desarrollo" className="py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Centered Header + Actions + Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          className="text-center"
        >
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#059669] dark:text-[#6ee7b7]">
            ✦ 02 · {locale === 'es' ? 'Desarrollo Profesional' : 'Professional Profile'}
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#172820] sm:text-3xl dark:text-white">
            {locale === 'es' ? 'CV, LinkedIn y Certificaciones' : 'CV, LinkedIn & Certifications'}
          </h2>
          <p className="mx-auto mt-1.5 max-w-xl text-sm text-[#486355] dark:text-[#a2bfb0]">
            {PROFILE.targetRole[locale]}
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <a
              href={PROFILE.cvEsPath}
              download="Victor-Rivera-CV-ES.pdf"
              className="keycap inline-flex items-center gap-2 rounded-xl border border-[#34d399] bg-gradient-to-r from-[#34d399] to-[#86efac] px-4 py-2 text-xs font-extrabold text-[#0a1410]"
            >
              <Download className="h-3.5 w-3.5" />
              CV Español
            </a>
            <a
              href={PROFILE.cvEnPath}
              download="Victor-Rivera-CV-EN.pdf"
              className="keycap inline-flex items-center gap-2 rounded-xl border border-[#cfe3d8] bg-white px-4 py-2 text-xs font-bold text-[#172820] hover:border-[#34d399] dark:border-[#2e4538] dark:bg-[#17241c] dark:text-[#e2f1e8] dark:hover:border-[#34d399]"
            >
              <Download className="h-3.5 w-3.5 text-[#059669] dark:text-[#6ee7b7]" />
              CV English
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="keycap inline-flex items-center gap-1.5 rounded-xl border border-[#cfe3d8] bg-white px-4 py-2 text-xs font-bold text-[#172820] hover:border-[#5eead4] dark:border-[#2e4538] dark:bg-[#17241c] dark:text-[#e2f1e8] dark:hover:border-[#5eead4]"
            >
              <Linkedin className="h-3.5 w-3.5 text-[#059669] dark:text-[#5eead4]" />
              LinkedIn
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <div className="mt-6 flex justify-center">
            <div className="inline-flex flex-wrap justify-center gap-1 rounded-2xl border border-[#cfe3d8] bg-white/85 p-1.5 backdrop-blur-md dark:border-[#24362c] dark:bg-[#131d17]/90">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    activeTab === tab.id
                      ? 'text-[#0a1410]'
                      : 'text-[#536e60] hover:text-[#172820] dark:text-[#98b8a6] dark:hover:text-white'
                  }`}
                >
                  {activeTab === tab.id && (
                    <motion.span
                      layoutId="pro-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#34d399] to-[#86efac]"
                    />
                  )}
                  <span className="relative z-10">{tab.label[locale]}</span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Animated Tab Body */}
        <AnimatePresence mode="wait">
          {activeTab === 'summary' && (
            <motion.div
              key="summary"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="mt-8 space-y-5"
            >
              <div className="grid items-start gap-5 lg:grid-cols-2">
                <div className="flex flex-col gap-5">
                  <div className="rounded-3xl border border-[#cfe3d8] bg-white/85 p-5 shadow-sm backdrop-blur-md dark:border-[#24362c] dark:bg-[#131d17]/85">
                    <div className="flex items-center gap-2 font-display text-sm font-extrabold text-[#172820] dark:text-white">
                      <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#34d399]/20 text-[#059669] dark:text-[#6ee7b7]">
                        <Briefcase className="h-4 w-4" />
                      </span>
                      {locale === 'es' ? 'Experiencia' : 'Experience'}
                    </div>
                    {EXPERIENCE.map((exp) => (
                      <div key={exp.role.es} className="mt-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-display text-sm font-bold text-[#172820] dark:text-[#e2f1e8]">
                            {exp.role[locale]}
                          </h3>
                          <span className="rounded-lg bg-[#34d399]/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#047857] dark:text-[#6ee7b7]">
                            {exp.period}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs font-semibold text-[#059669] dark:text-[#86efac]">
                          {exp.organization[locale]}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#486355] dark:text-[#a2bfb0]">
                          {exp.summary[locale]}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-3xl border border-[#cfe3d8] bg-white/85 p-5 shadow-sm backdrop-blur-md dark:border-[#24362c] dark:bg-[#131d17]/85">
                    <div className="flex items-center gap-2 font-display text-sm font-extrabold text-[#172820] dark:text-white">
                      <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#5eead4]/20 text-[#0d9488] dark:text-[#5eead4]">
                        <GraduationCap className="h-4 w-4" />
                      </span>
                      {locale === 'es' ? 'Formación Académica' : 'Education'}
                    </div>
                    <div className="mt-3.5 space-y-3.5">
                      {EDUCATION.map((edu) => (
                        <div
                          key={edu.degree.es}
                          className="rounded-2xl border border-[#dfeee6] bg-[#f6fbf8] p-3.5 dark:border-[#24362c] dark:bg-[#0d1410]/70"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1">
                            <h3 className="font-display text-sm font-bold text-[#172820] dark:text-[#e2f1e8]">
                              {edu.degree[locale]}
                            </h3>
                            <span className="font-mono text-[11px] text-[#536e60] dark:text-[#88a896]">
                              {locale === 'es' ? edu.period : edu.periodEn}
                            </span>
                          </div>
                          <p className="text-xs font-medium text-[#486355] dark:text-[#b4d0c0]">
                            {edu.institution[locale]}
                          </p>
                          <p className="mt-1 text-xs text-[#536e60] dark:text-[#88a896]">
                            {edu.details[locale]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-[#cfe3d8] bg-white/85 p-5 shadow-sm backdrop-blur-md dark:border-[#24362c] dark:bg-[#131d17]/85">
                  <h3 className="font-display text-sm font-extrabold text-[#172820] dark:text-white">
                    {locale === 'es' ? 'Lenguajes y Tecnologías' : 'Languages & Tech Stack'}
                  </h3>
                  <div className="mt-4 space-y-4">
                    {TECH_STACK.map((group) => (
                      <div key={group.group.es}>
                        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#536e60] dark:text-[#88a896]">
                          {group.group[locale]}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {group.items.map((skill) => (
                            <span
                              key={skill}
                              className="keycap-chip cursor-default rounded-lg border border-[#cfe3d8] bg-[#f6fbf8] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#1f362a] hover:border-[#34d399] dark:border-[#2e4538] dark:bg-[#17241c] dark:text-[#d6ece0] dark:hover:border-[#34d399]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Full-width compact Languages bar (eliminates empty vertical space) */}
              <div className="rounded-3xl border border-[#cfe3d8] bg-white/85 p-5 shadow-sm backdrop-blur-md dark:border-[#24362c] dark:bg-[#131d17]/85">
                <div className="flex items-center gap-2 font-display text-sm font-extrabold text-[#172820] dark:text-white">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#86efac]/25 text-[#15803d] dark:text-[#86efac]">
                    <Languages className="h-4 w-4" />
                  </span>
                  {locale === 'es' ? 'Idiomas' : 'Languages'}
                </div>
                <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                  {LANGUAGES.map((lang) => (
                    <motion.div
                      key={lang.name.es}
                      whileHover={{ y: -3, scale: 1.02 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 16 }}
                      className="flex items-center justify-between rounded-2xl border border-[#dfeee6] bg-[#f6fbf8] px-4 py-3 dark:border-[#24362c] dark:bg-[#0d1410]/75"
                    >
                      <p className="font-display text-sm font-bold text-[#172820] dark:text-white">
                        {lang.name[locale]}
                      </p>
                      <p className="font-mono text-xs font-semibold text-[#059669] dark:text-[#6ee7b7]">
                        {lang.level[locale]}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Centered Flex-Wrap Certifications (so 7 cards center cleanly without orphan left-alignment) */}
          {activeTab === 'certs' && (
            <motion.div
              key="certs"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="mt-8 flex flex-wrap justify-center gap-4"
            >
              {CERTIFICATIONS.map((cert, index) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04, type: 'spring', stiffness: 360, damping: 22 }}
                  whileHover={{ y: -5, scale: 1.015 }}
                  className="flex w-full flex-col justify-between rounded-2xl border border-[#cfe3d8] bg-white/85 p-4 shadow-sm backdrop-blur-md transition-colors hover:border-[#34d399] sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.75rem)] dark:border-[#24362c] dark:bg-[#131d17]/85 dark:hover:border-[#34d399]/70"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#059669] dark:text-[#6ee7b7]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {cert.year}
                      </span>
                      <span className="rounded-lg bg-[#ebf5ef] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#486355] dark:bg-[#1f3026] dark:text-[#a8c4b4]">
                        {cert.platform ?? 'Oficial'}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-display text-sm font-bold leading-snug text-[#172820] dark:text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-[#536e60] dark:text-[#98b8a6]">
                      <Award className="h-3.5 w-3.5 shrink-0 text-[#fde68a]" />
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#dfeee6] pt-3 dark:border-[#24362c]">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-[#f6fbf8] px-2 py-0.5 font-mono text-[10px] font-medium text-[#486355] dark:bg-[#0d1410] dark:text-[#a8c4b4]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeTab === 'pdf' && (
            <motion.div
              key="pdf"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="mt-8 overflow-hidden rounded-3xl border border-[#cfe3d8] bg-white/90 shadow-lg backdrop-blur-md dark:border-[#24362c] dark:bg-[#131d17]/90"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dfeee6] px-4 py-3 text-xs dark:border-[#24362c]">
                <span className="inline-flex items-center gap-2 font-mono font-semibold text-[#1f362a] dark:text-[#e2f1e8]">
                  <FileText className="h-4 w-4 text-[#34d399]" />
                  {pdfLang === 'es' ? 'Victor-Rivera-CV-ES.pdf' : 'Victor-Rivera-CV-EN.pdf'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPdfLang('es')}
                    className={`keycap-chip rounded-lg px-3 py-1 font-bold ${
                      pdfLang === 'es'
                        ? 'bg-[#34d399] text-[#0a1410]'
                        : 'border border-[#2e4538] text-[#536e60] dark:text-[#a8c4b4]'
                    }`}
                  >
                    Español
                  </button>
                  <button
                    type="button"
                    onClick={() => setPdfLang('en')}
                    className={`keycap-chip rounded-lg px-3 py-1 font-bold ${
                      pdfLang === 'en'
                        ? 'bg-[#34d399] text-[#0a1410]'
                        : 'border border-[#2e4538] text-[#536e60] dark:text-[#a8c4b4]'
                    }`}
                  >
                    English
                  </button>
                  <a
                    href={previewUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-2 py-1 font-bold text-[#059669] hover:underline dark:text-[#6ee7b7]"
                  >
                    {locale === 'es' ? 'Abrir' : 'Open'}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
              <iframe
                src={previewUrl}
                title="Vista previa del Currículum Vitae"
                className="h-[560px] w-full bg-[#0c120f]"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
