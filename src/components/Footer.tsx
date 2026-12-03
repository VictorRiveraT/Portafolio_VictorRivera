import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import type { Locale } from '../types';

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  return (
    <footer className="px-4 pt-6 pb-10 sm:px-6">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 rounded-3xl border border-[#cfe3d8] bg-white/85 p-6 text-center shadow-sm backdrop-blur-xl sm:flex-row sm:text-left dark:border-[#24362c] dark:bg-[#131d17]/85">
        <div>
          <p className="font-display text-base font-extrabold text-[#172820] dark:text-white">
            {PROFILE.fullName}
          </p>
          <p className="mt-0.5 font-mono text-xs text-[#536e60] dark:text-[#88a896]">
            {PROFILE.courseTag[locale]}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <a
            href={PROFILE.phoneHref}
            className="keycap-chip inline-flex items-center gap-1.5 rounded-xl border border-[#cfe3d8] bg-[#f6fbf8] px-3 py-1.5 font-mono text-xs font-semibold text-[#172820] hover:border-[#34d399] dark:border-[#2e4538] dark:bg-[#17241c] dark:text-[#6ee7b7]"
          >
            <Phone className="h-3.5 w-3.5" />
            {PROFILE.phoneDisplay}
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="keycap-chip inline-flex items-center gap-1.5 rounded-xl border border-[#cfe3d8] bg-[#f6fbf8] px-3 py-1.5 font-mono text-xs font-semibold text-[#172820] hover:border-[#86efac] dark:border-[#2e4538] dark:bg-[#17241c] dark:text-[#86efac]"
          >
            <Mail className="h-3.5 w-3.5" />
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="keycap-chip inline-flex items-center gap-1.5 rounded-xl border border-[#cfe3d8] bg-[#f6fbf8] px-3 py-1.5 text-xs font-bold text-[#172820] hover:border-[#34d399] dark:border-[#2e4538] dark:bg-[#17241c] dark:text-[#d6ece0]"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="keycap-chip inline-flex items-center gap-1.5 rounded-xl border border-[#cfe3d8] bg-[#f6fbf8] px-3 py-1.5 text-xs font-bold text-[#172820] hover:border-[#5eead4] dark:border-[#2e4538] dark:bg-[#17241c] dark:text-[#d6ece0]"
          >
            <Linkedin className="h-3.5 w-3.5" />
            LinkedIn
          </a>
          <a
            href="#acerca"
            aria-label="Volver al inicio"
            className="keycap inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#34d399] bg-gradient-to-br from-[#34d399] to-[#86efac] text-[#0a1410]"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
