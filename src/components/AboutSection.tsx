import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Cpu,
  Download,
  ExternalLink,
  Github,
  Headphones,
  Linkedin,
  Mail,
  MapPin,
  Music,
  Phone,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { CAREER_PLAN, HOBBIES, PROFILE, STATS } from '../data/portfolio';
import type { CareerMilestoneCategory, Locale } from '../types';

interface AboutSectionProps {
  locale: Locale;
}

const HOBBY_ICONS = {
  music: Music,
  cpu: Cpu,
  book: BookOpen,
  users: Users,
};

const HOBBY_ACCENTS = [
  'text-[#059669] bg-[#34d399]/20 dark:text-[#6ee7b7]',
  'text-[#0d9488] bg-[#5eead4]/20 dark:text-[#5eead4]',
  'text-[#15803d] bg-[#86efac]/20 dark:text-[#86efac]',
  'text-[#b45309] bg-[#fde68a]/25 dark:text-[#fde68a]',
];

const MILESTONE_META: Record<
  CareerMilestoneCategory,
  { label: { es: string; en: string }; badge: string; dot: string }
> = {
  university: {
    label: { es: 'Universidad', en: 'University' },
    badge: 'bg-[#fde68a]/25 text-[#a16207] dark:text-[#fde68a]',
    dot: 'bg-[#fde68a]',
  },
  work: {
    label: { es: 'Trabajo', en: 'Career' },
    badge: 'bg-[#6ee7b7]/20 text-[#047857] dark:text-[#6ee7b7]',
    dot: 'bg-[#34d399]',
  },
  cert: {
    label: { es: 'Certificado', en: 'Cert' },
    badge: 'bg-[#86efac]/25 text-[#15803d] dark:text-[#86efac]',
    dot: 'bg-[#86efac]',
  },
  grad: {
    label: { es: 'Posgrado', en: 'Grad Study' },
    badge: 'bg-[#5eead4]/20 text-[#0f766e] dark:text-[#5eead4]',
    dot: 'bg-[#5eead4]',
  },
};

const FUN_KEYS = [
  { key: 'ML', tip: { es: 'Modelos desde cero', en: 'Models from scratch' }, color: 'text-[#6ee7b7]' },
  { key: 'C#', tip: { es: '.NET 8 Microservicios', en: '.NET 8 Microservices' }, color: 'text-[#86efac]' },
  { key: 'PY', tip: { es: 'PyTorch & FastAPI', en: 'PyTorch & FastAPI' }, color: 'text-[#fde68a]' },
  { key: '✦', tip: { es: 'Cloud & Arquitectura', en: 'Cloud & Architecture' }, color: 'text-[#5eead4]' },
];

export function AboutSection({ locale }: AboutSectionProps) {
  const [activePhase, setActivePhase] = useState(0);
  const [activeKeyIdx, setActiveKeyIdx] = useState(0);
  const cvPath = locale === 'es' ? PROFILE.cvEsPath : PROFILE.cvEnPath;
  const currentHorizon = CAREER_PLAN[activePhase];

  return (
    <section id="acerca" className="relative pt-10 pb-16 sm:pt-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Balanced Hero Grid */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            className="text-center lg:col-span-7 lg:text-left"
          >
            <motion.div
              whileHover={{ scale: 1.04, y: -2 }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#34d399]/40 bg-white/85 px-3.5 py-1.5 text-xs font-bold text-[#047857] shadow-sm backdrop-blur-md dark:border-[#34d399]/35 dark:bg-[#16221b]/90 dark:text-[#6ee7b7]"
            >
              <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#fde68a]" />
              <span>{PROFILE.courseTag[locale]}</span>
            </motion.div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#172820] sm:text-5xl dark:text-[#e8f5ee]">
              {PROFILE.fullName}
            </h1>

            <p className="mt-3 bg-gradient-to-r from-[#059669] via-[#10b981] to-[#14b8a6] bg-clip-text text-base font-bold text-transparent sm:text-lg dark:from-[#34d399] dark:via-[#86efac] dark:to-[#5eead4]">
              {PROFILE.headline[locale]}
            </p>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#486355] sm:text-base lg:mx-0 dark:text-[#a2bfb0]">
              {PROFILE.heroSummary[locale]}
            </p>

            {/* Contact Keycap Chips */}
            <div className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
              <a
                href={PROFILE.phoneHref}
                className="keycap-chip inline-flex items-center gap-1.5 rounded-xl border border-[#cfe3d8] bg-white/90 px-3 py-1.5 font-mono text-xs font-semibold text-[#172820] hover:border-[#34d399] dark:border-[#2e4538] dark:bg-[#17241c]/90 dark:text-[#6ee7b7] dark:hover:border-[#34d399]"
              >
                <Phone className="h-3.5 w-3.5" />
                {PROFILE.phoneDisplay}
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="keycap-chip inline-flex items-center gap-1.5 rounded-xl border border-[#cfe3d8] bg-white/90 px-3 py-1.5 font-mono text-xs font-semibold text-[#172820] hover:border-[#86efac] dark:border-[#2e4538] dark:bg-[#17241c]/90 dark:text-[#86efac] dark:hover:border-[#86efac]"
              >
                <Mail className="h-3.5 w-3.5" />
                {PROFILE.email}
              </a>

              <span className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 font-mono text-xs text-[#536e60] dark:text-[#88a896]">
                <MapPin className="h-3.5 w-3.5 text-[#34d399]" />
                {PROFILE.location[locale]}
              </span>
            </div>

            {/* Main Bouncy Keycap Action Row */}
            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a
                href="#proyectos"
                className="keycap inline-flex items-center gap-2 rounded-2xl border border-[#34d399] bg-gradient-to-r from-[#34d399] to-[#86efac] px-5 py-2.5 text-sm font-extrabold text-[#0a1410]"
              >
                {locale === 'es' ? 'Ver Proyectos' : 'Explore Projects'}
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={cvPath}
                download
                className="keycap inline-flex items-center gap-2 rounded-2xl border border-[#cfe3d8] bg-white px-4 py-2.5 text-sm font-bold text-[#172820] hover:border-[#34d399] dark:border-[#2e4538] dark:bg-[#17241c] dark:text-[#e2f1e8] dark:hover:border-[#34d399]"
              >
                <Download className="h-4 w-4 text-[#059669] dark:text-[#6ee7b7]" />
                CV (PDF)
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="keycap inline-flex items-center gap-2 rounded-2xl border border-[#cfe3d8] bg-white px-4 py-2.5 text-sm font-bold text-[#172820] hover:border-[#5eead4] dark:border-[#2e4538] dark:bg-[#17241c] dark:text-[#e2f1e8] dark:hover:border-[#5eead4]"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="keycap inline-flex items-center gap-2 rounded-2xl border border-[#cfe3d8] bg-white px-4 py-2.5 text-sm font-bold text-[#172820] hover:border-[#86efac] dark:border-[#2e4538] dark:bg-[#17241c] dark:text-[#e2f1e8] dark:hover:border-[#86efac]"
              >
                <Linkedin className="h-4 w-4 text-[#059669] dark:text-[#34d399]" />
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Right Cozy Interactive Desk Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.08 }}
            className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <div className="rounded-3xl border border-[#cfe3d8] bg-white/85 p-5 shadow-xl shadow-[#10b981]/8 backdrop-blur-xl dark:border-[#24362c] dark:bg-[#131d17]/85 dark:shadow-black/35">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#86efac]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#fde68a]" />
                </div>
                <span className="font-mono text-[11px] text-[#536e60] dark:text-[#88a896]">
                  victor.dev
                </span>
              </div>

              <div className="rounded-2xl border border-[#d8eae0] bg-gradient-to-br from-[#edf8f2] to-[#f4fbf7] p-4 dark:border-[#24362c] dark:bg-gradient-to-br dark:from-[#19261f] dark:to-[#101813]">
                {PROFILE.hasProfilePhoto && (
                  <div className="mb-4 flex flex-col items-center">
                    <motion.div
                      whileHover={{ scale: 1.04, rotate: 1 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                      className="rounded-2xl bg-gradient-to-br from-[#34d399] via-[#86efac] to-[#5eead4] p-[2.5px] shadow-lg shadow-[#10b981]/20"
                    >
                      <img
                        src={PROFILE.profilePhotoPath}
                        alt={PROFILE.fullName}
                        className="h-36 w-36 rounded-[14px] object-cover object-center sm:h-40 sm:w-40"
                      />
                    </motion.div>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#536e60] dark:text-[#98b8a6]">
                    {locale === 'es' ? 'toca las teclas ↓' : 'press the keys ↓'}
                  </span>
                  <span className="rounded-full bg-[#34d399]/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#047857] dark:text-[#6ee7b7]">
                    dev ✦ 2026
                  </span>
                </div>

                <div className="mt-2.5 grid grid-cols-4 gap-2">
                  {FUN_KEYS.map((item, idx) => {
                    const active = activeKeyIdx === idx;
                    return (
                      <motion.button
                        key={item.key}
                        type="button"
                        onClick={() => setActiveKeyIdx(idx)}
                        whileHover={{ y: -4, scale: 1.05 }}
                        whileTap={{ y: 2, scale: 0.94 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 16 }}
                        className={`keycap flex h-11 items-center justify-center rounded-xl border font-mono text-sm font-bold ${
                          active
                            ? 'border-[#34d399] bg-[#34d399]/20 text-[#172820] dark:bg-[#23382c] dark:text-white'
                            : 'border-[#cfe3d8] bg-white text-[#354f42] dark:border-[#2e4538] dark:bg-[#131d17] dark:text-[#d6ece0]'
                        }`}
                      >
                        <span className={active ? item.color : ''}>{item.key}</span>
                      </motion.button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeKeyIdx}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="mt-2.5 text-center font-mono text-xs font-semibold text-[#047857] dark:text-[#6ee7b7]"
                  >
                    ✦ {FUN_KEYS[activeKeyIdx].tip[locale]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="mt-3.5 grid grid-cols-4 gap-2">
                {STATS.map((stat) => (
                  <motion.div
                    key={stat.label.es}
                    whileHover={{ y: -3 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                    className="rounded-xl border border-[#dfeee6] bg-[#f6fbf8] p-2.5 text-center dark:border-[#24362c] dark:bg-[#0d1410]/90"
                  >
                    <p className="font-display text-lg font-extrabold text-[#172820] dark:text-[#e2f1e8]">
                      {stat.value}
                    </p>
                    <p className="text-[10px] font-semibold text-[#536e60] dark:text-[#88a896]">
                      {stat.label[locale]}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Equal-Height Section 1 Grid: Purpose + Hobbies & Career Plan */}
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="flex flex-col justify-between gap-4 lg:col-span-5"
          >
            <div className="rounded-3xl border border-[#cfe3d8] bg-white/85 p-5 shadow-sm backdrop-blur-md dark:border-[#24362c] dark:bg-[#131d17]/85">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#172820] dark:text-[#e2f1e8]">
                <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#34d399]/20 text-[#059669] dark:text-[#6ee7b7]">
                  <Target className="h-4 w-4" />
                </span>
                {locale === 'es' ? 'Propósito del Portafolio' : 'Portfolio Purpose'}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#486355] dark:text-[#a2bfb0]">
                {PROFILE.portfolioPurpose[locale]}
              </p>
            </div>

            <div className="grid flex-1 grid-cols-2 gap-3">
              {HOBBIES.map((hobby, idx) => {
                const Icon = HOBBY_ICONS[hobby.icon];
                return (
                  <motion.div
                    key={hobby.id}
                    whileHover={{ y: -4, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                    className="flex flex-col justify-between rounded-2xl border border-[#cfe3d8] bg-white/85 p-4 shadow-sm backdrop-blur-md dark:border-[#24362c] dark:bg-[#131d17]/85"
                  >
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-xl ${HOBBY_ACCENTS[idx % HOBBY_ACCENTS.length]}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="mt-3">
                      <h3 className="font-display text-xs font-bold text-[#172820] dark:text-[#e2f1e8]">
                        {hobby.title[locale]}
                      </h3>
                      <p className="mt-1 text-[11px] leading-snug text-[#536e60] dark:text-[#88a896]">
                        {hobby.description[locale]}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Interactive Career Plan — Equal Height */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24, delay: 0.06 }}
            className="flex flex-col rounded-3xl border border-[#cfe3d8] bg-white/85 p-6 shadow-sm backdrop-blur-md lg:col-span-7 dark:border-[#24362c] dark:bg-[#131d17]/85"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#34d399]/20 text-[#059669] dark:text-[#6ee7b7]">
                  <Compass className="h-4 w-4" />
                </span>
                <h2 className="font-display text-lg font-extrabold text-[#172820] dark:text-[#e2f1e8]">
                  {locale === 'es' ? 'Plan de Carrera' : 'Career Plan'}
                </h2>
              </div>

              <div className="flex gap-1 rounded-2xl border border-[#d8eae0] bg-[#eff8f3] p-1 dark:border-[#24362c] dark:bg-[#0c120f]">
                {CAREER_PLAN.map((item, idx) => (
                  <button
                    key={item.timeframe}
                    type="button"
                    onClick={() => setActivePhase(idx)}
                    className={`relative rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
                      activePhase === idx
                        ? 'text-[#0a1410]'
                        : 'text-[#536e60] hover:text-[#172820] dark:text-[#88a896] dark:hover:text-white'
                    }`}
                  >
                    {activePhase === idx && (
                      <motion.span
                        layoutId="career-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#34d399] to-[#86efac]"
                      />
                    )}
                    <span className="relative z-10">{item.phase[locale]}</span>
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                className="mt-5 flex flex-1 flex-col rounded-2xl border border-[#dfeee6] bg-[#f6fbf8] p-5 dark:border-[#24362c] dark:bg-[#0d1410]/75"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#059669] dark:text-[#6ee7b7]">
                    {currentHorizon.phase[locale]}
                  </span>
                  <span className="rounded-lg bg-[#34d399]/20 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#047857] dark:bg-[#23382c] dark:text-[#a7f3d0]">
                    {currentHorizon.timeframe}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-extrabold text-[#172820] dark:text-white">
                  {currentHorizon.title[locale]}
                </h3>
                <p className="mt-1.5 text-sm text-[#486355] dark:text-[#a2bfb0]">
                  {currentHorizon.description[locale]}
                </p>

                <ul className="mt-4 space-y-2.5 border-t border-[#d8eae0] pt-4 text-sm text-[#243b30] dark:border-[#24362c] dark:text-[#cde5d7]">
                  {currentHorizon.milestones.map((item) => {
                    const meta = MILESTONE_META[item.category];
                    return (
                      <li key={item.label.es} className="flex flex-wrap items-center gap-2">
                        <span className={`h-2 w-2 shrink-0 rounded-full ${meta.dot}`} />
                        <span className="flex-1 text-xs font-semibold sm:text-sm">
                          {item.label[locale]}
                        </span>
                        <span
                          className={`rounded-lg px-2 py-0.5 font-mono text-[10px] font-bold ${meta.badge}`}
                        >
                          {meta.label[locale]}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <p className="mt-auto border-t border-[#d8eae0] pt-3.5 text-center font-mono text-xs italic text-[#059669] dark:border-[#24362c] dark:text-[#86efac]">
                  {PROFILE.motto[locale]}
                </p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Cozy Spotify Playlist Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="mt-6 rounded-3xl border border-[#cfe3d8] bg-white/85 p-5 shadow-sm backdrop-blur-md dark:border-[#24362c] dark:bg-[#131d17]/85"
        >
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#1db954]/20 text-[#15803d] dark:text-[#6ee7b7]">
                <Headphones className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-display text-sm font-extrabold text-[#172820] dark:text-white">
                  {locale === 'es' ? 'Mi Playlist en Spotify' : 'My Spotify Playlist'}
                </h3>
                <p className="text-xs text-[#536e60] dark:text-[#88a896]">
                  {locale === 'es'
                    ? 'Lo que escucho mientras programo y construyo proyectos.'
                    : 'What I listen to while coding and building projects.'}
                </p>
              </div>
            </div>

            <a
              href={PROFILE.spotifyPlaylistUrl}
              target="_blank"
              rel="noreferrer"
              className="keycap-chip inline-flex items-center gap-1.5 rounded-xl border border-[#34d399]/50 bg-[#ecfdf5] px-3 py-1.5 font-mono text-xs font-bold text-[#047857] hover:border-[#34d399] dark:border-[#34d399]/35 dark:bg-[#192920] dark:text-[#6ee7b7]"
            >
              Spotify
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          <iframe
            src={PROFILE.spotifyEmbedUrl}
            title="Spotify Playlist — Victor Rivera"
            width="100%"
            height="352"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-2xl border-0"
          />
        </motion.div>
      </div>
    </section>
  );
}
