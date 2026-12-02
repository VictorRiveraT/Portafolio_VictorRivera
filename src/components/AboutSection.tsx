import {
  ArrowRight,
  BookOpen,
  Compass,
  Cpu,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Music,
  Target,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { CAREER_PLAN, HOBBIES, PROFILE, STATS } from '../data/portfolio';
import type { Locale } from '../types';

interface AboutSectionProps {
  locale: Locale;
}

const HOBBY_ICONS = {
  music: Music,
  cpu: Cpu,
  book: BookOpen,
  users: Users,
};

export function AboutSection({ locale }: AboutSectionProps) {
  const [activePhase, setActivePhase] = useState(0);
  const cvPath = locale === 'es' ? PROFILE.cvEsPath : PROFILE.cvEnPath;
  const currentHorizon = CAREER_PLAN[activePhase];

  return (
    <section
      id="acerca"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-white/10"
    >
      {/* Compact Dark Hero */}
      <div className="bg-grid-pattern relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-blue-500/10 via-transparent to-transparent dark:from-sky-500/12" />

        <div className="relative mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left Intro */}
            <div className="lg:col-span-8">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-3 py-1 text-xs font-semibold text-blue-800 dark:border-sky-400/25 dark:bg-sky-500/10 dark:text-sky-300">
                <span className="h-2 w-2 rounded-full bg-blue-600 dark:bg-sky-400" />
                <span>{PROFILE.courseTag[locale]}</span>
              </div>

              <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
                {PROFILE.fullName}
              </h1>

              <p className="mt-3 text-base font-medium text-blue-700 sm:text-lg dark:text-sky-300">
                {PROFILE.headline[locale]}
              </p>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                {PROFILE.heroSummary[locale]}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                  {PROFILE.location[locale]}
                </span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 transition hover:text-blue-700 dark:hover:text-sky-300"
                >
                  <Mail className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                  {PROFILE.email}
                </a>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href="#proyectos"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                >
                  {locale === 'es' ? 'Ver Proyectos' : 'View Projects'}
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={cvPath}
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-blue-400 dark:border-white/15 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-sky-400/60"
                >
                  <Download className="h-4 w-4" />
                  CV (PDF)
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-400 dark:border-white/15 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-white/30"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-blue-400 dark:border-white/15 dark:bg-slate-900/80 dark:text-slate-100 dark:hover:border-sky-400/60"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Compact Avatar + Stats */}
            <div className="lg:col-span-4">
              <div className="mx-auto max-w-xs rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-[#0d1323]">
                {PROFILE.hasProfilePhoto ? (
                  <img
                    src={PROFILE.profilePhotoPath}
                    alt={PROFILE.fullName}
                    className="aspect-[4/3] w-full rounded-xl object-cover"
                  />
                ) : (
                  <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 via-[#101c3a] to-[#0a0f1f] text-white">
                    <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/15 font-display text-2xl font-extrabold text-sky-300">
                      {PROFILE.initials}
                    </span>
                    <p className="mt-3 font-mono text-[11px] text-slate-300">
                      ML · Microservices · UPCH
                    </p>
                  </div>
                )}

                <div className="mt-3 grid grid-cols-2 gap-2">
                  {STATS.map((stat) => (
                    <div
                      key={stat.label.es}
                      className="rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 dark:border-white/5 dark:bg-white/[0.03]"
                    >
                      <p className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
                        {stat.value}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {stat.label[locale]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Section 1: Purpose + Interactive Career Plan Tabs + Hobbies */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Purpose + Hobbies */}
          <div className="space-y-5 lg:col-span-5">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-sky-400">
                01 · {locale === 'es' ? 'Acerca de Mí' : 'About Me'}
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {locale === 'es' ? 'Propósito e Intereses' : 'Purpose & Interests'}
              </h2>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#0d1323]">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Target className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                {locale === 'es' ? 'Propósito del Portafolio' : 'Portfolio Purpose'}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {PROFILE.portfolioPurpose[locale]}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {HOBBIES.map((hobby) => {
                const Icon = HOBBY_ICONS[hobby.icon];
                return (
                  <div
                    key={hobby.id}
                    className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-white/10 dark:bg-[#0d1323]"
                  >
                    <Icon className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                    <h3 className="mt-2 font-display text-xs font-bold text-slate-900 dark:text-white">
                      {hobby.title[locale]}
                    </h3>
                    <p className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                      {hobby.description[locale]}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Interactive Career Plan */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-white/10 dark:bg-[#0d1323]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Compass className="h-5 w-5 text-blue-600 dark:text-sky-400" />
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {locale === 'es' ? 'Plan de Carrera' : 'Career Plan'}
                </h3>
              </div>

              <div className="flex gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-950/80">
                {CAREER_PLAN.map((item, index) => (
                  <button
                    key={item.timeframe}
                    type="button"
                    onClick={() => setActivePhase(index)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      activePhase === index
                        ? 'bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    {item.phase[locale]}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50/70 p-5 dark:border-white/5 dark:bg-white/[0.02]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-blue-700 dark:text-sky-400">
                  {currentHorizon.phase[locale]}
                </span>
                <span className="rounded-md bg-slate-200/70 px-2.5 py-0.5 font-mono text-xs text-slate-700 dark:bg-white/10 dark:text-slate-300">
                  {currentHorizon.timeframe}
                </span>
              </div>

              <h4 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                {currentHorizon.title[locale]}
              </h4>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                {currentHorizon.description[locale]}
              </p>

              <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-4 text-sm text-slate-700 dark:border-white/10 dark:text-slate-300">
                {currentHorizon.goals[locale].map((goal) => (
                  <li key={goal} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
