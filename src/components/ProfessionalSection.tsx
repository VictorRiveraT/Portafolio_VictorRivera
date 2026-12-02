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
    <section
      id="desarrollo"
      className="border-b border-slate-200/80 bg-slate-100/50 py-14 sm:py-18 dark:border-white/10 dark:bg-[#0a0f1d]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Title + Quick CV/LinkedIn Actions */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-sky-400">
              02 · {locale === 'es' ? 'Desarrollo Profesional' : 'Professional Development'}
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {locale === 'es' ? 'CV, LinkedIn y Certificaciones' : 'CV, LinkedIn & Certifications'}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              {PROFILE.targetRole[locale]}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={PROFILE.cvEsPath}
              download="Victor-Rivera-CV-ES.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <Download className="h-3.5 w-3.5" />
              CV Español
            </a>
            <a
              href={PROFILE.cvEnPath}
              download="Victor-Rivera-CV-EN.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-blue-400 dark:border-white/15 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400/60"
            >
              <Download className="h-3.5 w-3.5" />
              CV English
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-blue-500/40 bg-blue-600/10 px-4 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-600/20 dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-300 dark:hover:bg-sky-400/20"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Interactive Tabs so the section stays clean and uncluttered */}
        <div className="mt-7 flex flex-wrap gap-2 border-b border-slate-200 pb-4 dark:border-white/10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                activeTab === tab.id
                  ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900 dark:border-white/10 dark:bg-[#0d1323] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {tab.label[locale]}
            </button>
          ))}
        </div>

        {/* Tab 1: Compact Resume + Stack + Languages */}
        {activeTab === 'summary' && (
          <div className="mt-6 grid gap-5 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              {/* Experience */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#0d1323]">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                  <Briefcase className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                  {locale === 'es' ? 'Experiencia' : 'Experience'}
                </div>
                {EXPERIENCE.map((exp) => (
                  <div key={exp.role.es} className="mt-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        {exp.role[locale]}
                      </h3>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-blue-700 dark:text-sky-400">
                      {exp.organization[locale]}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {exp.summary[locale]}
                    </p>
                  </div>
                ))}
              </div>

              {/* Education */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#0d1323]">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                  <GraduationCap className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                  {locale === 'es' ? 'Formación Académica' : 'Education'}
                </div>
                <div className="mt-3 space-y-4">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree.es}
                      className="border-l-2 border-slate-200 pl-3.5 dark:border-sky-500/30"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                          {edu.degree[locale]}
                        </h3>
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {locale === 'es' ? edu.period : edu.periodEn}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {edu.institution[locale]}
                      </p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {edu.details[locale]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tech Stack & Languages */}
            <div className="space-y-5 lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#0d1323]">
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {locale === 'es' ? 'Lenguajes y Tecnologías' : 'Languages & Tech Stack'}
                </h3>
                <div className="mt-3.5 space-y-3">
                  {TECH_STACK.map((group) => (
                    <div key={group.group.es}>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {group.group[locale]}
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#0d1323]">
                <div className="flex items-center gap-2 font-display text-sm font-bold text-slate-900 dark:text-white">
                  <Languages className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                  {locale === 'es' ? 'Idiomas' : 'Languages'}
                </div>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {LANGUAGES.map((lang) => (
                    <div
                      key={lang.name.es}
                      className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-center dark:border-white/5 dark:bg-white/[0.03]"
                    >
                      <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        {lang.name[locale]}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-blue-700 dark:text-sky-400">
                        {lang.level[locale]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Compact Certifications Grid */}
        {activeTab === 'certs' && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-blue-400 dark:border-white/10 dark:bg-[#0d1323] dark:hover:border-sky-400/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-blue-700 dark:text-sky-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {cert.year}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:bg-white/5 dark:text-slate-400">
                      {cert.platform ?? 'Oficial'}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-sm font-bold leading-snug text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <Award className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3 dark:border-white/10">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-slate-50 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-white/5 dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Embedded PDF Viewer */}
        {activeTab === 'pdf' && (
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#0d1323]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 text-xs dark:border-white/10">
              <span className="inline-flex items-center gap-2 font-mono font-medium text-slate-700 dark:text-slate-300">
                <FileText className="h-4 w-4 text-sky-400" />
                {pdfLang === 'es' ? 'Victor-Rivera-CV-ES.pdf' : 'Victor-Rivera-CV-EN.pdf'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPdfLang('es')}
                  className={`rounded-lg px-3 py-1 font-semibold ${
                    pdfLang === 'es'
                      ? 'bg-sky-500 text-slate-950'
                      : 'text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10'
                  }`}
                >
                  Español
                </button>
                <button
                  type="button"
                  onClick={() => setPdfLang('en')}
                  className={`rounded-lg px-3 py-1 font-semibold ${
                    pdfLang === 'en'
                      ? 'bg-sky-500 text-slate-950'
                      : 'text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10'
                  }`}
                >
                  English
                </button>
                <a
                  href={previewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 font-semibold text-blue-700 hover:underline dark:text-sky-400"
                >
                  {locale === 'es' ? 'Abrir' : 'Open'}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
            <iframe
              src={previewUrl}
              title="Vista previa del Currículum Vitae"
              className="h-[560px] w-full bg-slate-900"
            />
          </div>
        )}
      </div>
    </section>
  );
}
