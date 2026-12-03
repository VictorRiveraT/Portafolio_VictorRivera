import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  FolderGit2,
  Github,
  Sparkles,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { LANGUAGE_COLORS, PROFILE, PROJECTS } from '../data/portfolio';
import type { Locale, ProjectCategory, ProjectItem } from '../types';

interface ProjectsSectionProps {
  locale: Locale;
}

type FilterOption = 'all' | 'featured' | ProjectCategory;

const CATEGORY_STRIP: Record<ProjectCategory, string> = {
  architecture: 'from-[#34d399] to-[#86efac]',
  ml: 'from-[#10b981] to-[#5eead4]',
  systems: 'from-[#6ee7b7] to-[#fde68a]',
};

export function ProjectsSection({ locale }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProjects = PROJECTS.filter((project) => {
    if (filter === 'all') return true;
    if (filter === 'featured') return Boolean(project.featured);
    return project.category === filter;
  });

  const featuredCount = PROJECTS.filter((p) => p.featured).length;

  const filters: { id: FilterOption; label: { es: string; en: string } }[] = [
    { id: 'all', label: { es: `Todos (${PROJECTS.length})`, en: `All (${PROJECTS.length})` } },
    { id: 'featured', label: { es: `Destacados (${featuredCount})`, en: `Featured (${featuredCount})` } },
    { id: 'architecture', label: { es: 'Arquitectura', en: 'Architecture' } },
    { id: 'ml', label: { es: 'ML & NLP', en: 'ML & NLP' } },
    { id: 'systems', label: { es: 'IoT & Sistemas', en: 'IoT & Systems' } },
  ];

  return (
    <section id="proyectos" className="py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Centered Header + Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: 'spring', stiffness: 280, damping: 24 }}
          className="text-center"
        >
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#059669] dark:text-[#6ee7b7]">
            ✦ 03 · {locale === 'es' ? 'Proyectos' : 'Projects'}
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#172820] sm:text-3xl dark:text-white">
            {locale === 'es'
              ? 'Proyectos Académicos y de Ingeniería'
              : 'Academic & Engineering Projects'}
          </h2>
          <p className="mx-auto mt-1.5 max-w-xl text-sm text-[#486355] dark:text-[#a2bfb0]">
            {locale === 'es'
              ? 'Haz clic en cualquier tarjeta para abrir sus detalles, tecnologías y capturas.'
              : 'Click any card to inspect full details, technologies, and screenshots.'}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex flex-wrap justify-center gap-1 rounded-2xl border border-[#cfe3d8] bg-white/85 p-1.5 backdrop-blur-md dark:border-[#24362c] dark:bg-[#131d17]/90">
              {filters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    filter === item.id
                      ? 'text-[#0a1410]'
                      : 'text-[#536e60] hover:text-[#172820] dark:text-[#98b8a6] dark:hover:text-white'
                  }`}
                >
                  {filter === item.id && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#34d399] to-[#86efac]"
                    />
                  )}
                  <span className="relative z-10">{item.label[locale]}</span>
                </button>
              ))}
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="keycap inline-flex items-center gap-2 rounded-xl border border-[#cfe3d8] bg-white px-3.5 py-2 font-mono text-xs font-bold text-[#172820] hover:border-[#34d399] dark:border-[#2e4538] dark:bg-[#17241c] dark:text-[#d6ece0] dark:hover:border-[#34d399]"
            >
              <Github className="h-4 w-4 text-[#059669] dark:text-[#6ee7b7]" />
              @{PROFILE.githubHandle}
            </a>
          </div>
        </motion.div>

        {/* Centered Flex-Wrap Bouncy Project Cards (no orphan left-alignment) */}
        <motion.div layout className="mt-8 flex flex-wrap justify-center gap-5">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                initial={{ opacity: 0, scale: 0.94, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                whileHover={{ y: -6, scale: 1.015 }}
                whileTap={{ y: 1, scale: 0.985 }}
                transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                className="group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#cfe3d8] bg-white/85 shadow-sm backdrop-blur-md hover:border-[#34d399] hover:shadow-xl hover:shadow-[#34d399]/12 focus:outline-none focus:ring-2 focus:ring-[#34d399] sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.85rem)] dark:border-[#24362c] dark:bg-[#131d17]/85 dark:hover:border-[#34d399]/70 dark:hover:shadow-[#10b981]/12"
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${CATEGORY_STRIP[project.category]}`} />

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="truncate font-semibold text-[#059669] dark:text-[#6ee7b7]">
                      {project.course[locale]}
                    </span>
                    <div className="flex shrink-0 items-center gap-1.5">
                      {project.featured && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-[#fde68a]/25 px-2 py-0.5 text-[10px] font-bold text-[#a16207] dark:text-[#fde68a]">
                          <Sparkles className="h-2.5 w-2.5" />
                          Top
                        </span>
                      )}
                      <span className="text-[#536e60] dark:text-[#88a896]">{project.term}</span>
                    </div>
                  </div>

                  <h3 className="mt-2 font-display text-base font-extrabold leading-snug text-[#172820] transition-colors group-hover:text-[#059669] dark:text-white dark:group-hover:text-[#86efac]">
                    {project.title[locale]}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[#486355] dark:text-[#a2bfb0]">
                    {project.tagline[locale]}
                  </p>

                  {/* Bouncy Keycap Chips for Languages + Stack */}
                  <div className="mt-4 mb-5 flex flex-wrap gap-1.5">
                    {project.languages.map((lang) => (
                      <span
                        key={lang}
                        className="keycap-chip inline-flex items-center gap-1.5 rounded-lg border border-[#34d399]/45 bg-[#ecfdf5] px-2 py-0.5 font-mono text-[11px] font-bold text-[#172820] dark:border-[#34d399]/35 dark:bg-[#192920] dark:text-[#e2f1e8]"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: LANGUAGE_COLORS[lang] ?? '#34d399' }}
                        />
                        {lang}
                      </span>
                    ))}
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="keycap-chip rounded-lg border border-[#dfeee6] bg-[#f6fbf8] px-2 py-0.5 font-mono text-[10px] font-medium text-[#486355] dark:border-[#24362c] dark:bg-[#0d1410]/85 dark:text-[#a8c4b4]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#dfeee6] pt-3.5 text-xs dark:border-[#24362c]">
                    <span className="inline-flex items-center gap-1 font-bold text-[#059669] dark:text-[#6ee7b7]">
                      {project.screenshotUrl
                        ? locale === 'es'
                          ? 'Ver detalles y captura'
                          : 'Details & capture'
                        : locale === 'es'
                          ? 'Ver detalles'
                          : 'Inspect'}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>

                    <div className="flex items-center gap-1.5">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(event) => event.stopPropagation()}
                          className="keycap-chip inline-flex items-center gap-1 rounded-lg border border-[#34d399]/60 bg-[#34d399]/15 px-2 py-1 font-mono text-[10px] font-bold text-[#047857] dark:text-[#6ee7b7]"
                        >
                          <ExternalLink className="h-3 w-3" />
                          Live
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(event) => event.stopPropagation()}
                          className="keycap-chip inline-flex items-center gap-1 rounded-lg border border-[#cfe3d8] bg-white px-2.5 py-1 font-mono text-[10px] font-bold text-[#1f362a] hover:border-[#34d399] dark:border-[#2e4538] dark:bg-[#17241c] dark:text-[#d6ece0] dark:hover:border-[#34d399]"
                        >
                          <FolderGit2 className="h-3 w-3" />
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Spring Pop-In Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: 'spring', stiffness: 400, damping: 26 }}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#cfe3d8] bg-white shadow-2xl dark:border-[#2e4538] dark:bg-[#131d17]"
              onClick={(event) => event.stopPropagation()}
            >
              <div
                className={`h-2 w-full bg-gradient-to-r ${CATEGORY_STRIP[selectedProject.category]}`}
              />

              <div className="p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-semibold text-[#059669] dark:text-[#6ee7b7]">
                      <span>{selectedProject.course[locale]}</span>
                      <span>·</span>
                      <span>{selectedProject.term}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1 text-[#536e60] dark:text-[#86efac]">
                        <Users className="h-3.5 w-3.5" />
                        {selectedProject.role[locale]} ({selectedProject.teamSize})
                      </span>
                    </div>

                    <h3
                      id="project-modal-title"
                      className="mt-2 font-display text-2xl font-extrabold text-[#172820] dark:text-white"
                    >
                      {selectedProject.title[locale]}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Cerrar detalle"
                    className="keycap inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#cfe3d8] bg-[#f6fbf8] text-[#1f362a] dark:border-[#2e4538] dark:bg-[#19261e] dark:text-[#e2f1e8]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {selectedProject.screenshotUrl && (
                  <img
                    src={selectedProject.screenshotUrl}
                    alt={selectedProject.title[locale]}
                    className="mt-4 w-full rounded-2xl border border-[#24362c] object-cover"
                  />
                )}

                {selectedProject.metrics && (
                  <div className="mt-4 inline-block rounded-xl border border-[#34d399]/35 bg-[#34d399]/15 px-3 py-1.5 font-mono text-xs font-bold text-[#047857] dark:text-[#6ee7b7]">
                    ✦ {selectedProject.metrics[locale]}
                  </div>
                )}

                <p className="mt-4 text-sm leading-relaxed text-[#2f493c] dark:text-[#b4d0c0]">
                  {selectedProject.summary[locale]}
                </p>

                <div className="mt-5">
                  <h4 className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#536e60] dark:text-[#88a896]">
                    {locale === 'es' ? 'Aportes Técnicos Clave' : 'Key Technical Contributions'}
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-[#2f493c] dark:text-[#d6ece0]">
                    {selectedProject.highlights[locale].map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669] dark:text-[#34d399]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 grid gap-4 rounded-2xl border border-[#dfeee6] bg-[#f6fbf8] p-4 sm:grid-cols-2 dark:border-[#24362c] dark:bg-[#0d1410]/80">
                  <div>
                    <h4 className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#536e60] dark:text-[#88a896]">
                      <Code2 className="h-3.5 w-3.5 text-[#34d399]" />
                      {locale === 'es' ? 'Lenguajes' : 'Languages'}
                    </h4>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selectedProject.languages.map((lang) => (
                        <span
                          key={lang}
                          className="keycap-chip inline-flex items-center gap-1.5 rounded-lg border border-[#34d399]/45 bg-white px-2.5 py-1 font-mono text-xs font-bold text-[#172820] dark:bg-[#192920] dark:text-white"
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: LANGUAGE_COLORS[lang] ?? '#34d399' }}
                          />
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#536e60] dark:text-[#88a896]">
                      <Wrench className="h-3.5 w-3.5 text-[#86efac]" />
                      {locale === 'es' ? 'Tecnologías' : 'Technologies'}
                    </h4>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selectedProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="keycap-chip rounded-lg border border-[#cfe3d8] bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-[#1f362a] dark:border-[#2e4538] dark:bg-[#17241c] dark:text-[#d6ece0]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-[#dfeee6] pt-4 dark:border-[#24362c]">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="keycap inline-flex items-center gap-2 rounded-xl border border-[#5eead4] bg-[#5eead4]/20 px-4 py-2 text-xs font-extrabold text-[#0f766e] dark:text-[#5eead4]"
                    >
                      <ExternalLink className="h-4 w-4" />
                      {locale === 'es' ? 'Abrir plataforma en vivo' : 'Open live site'}
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="keycap inline-flex items-center gap-2 rounded-xl border border-[#34d399] bg-gradient-to-r from-[#34d399] to-[#86efac] px-4 py-2 text-xs font-extrabold text-[#0a1410]"
                    >
                      <Github className="h-4 w-4" />
                      {locale === 'es' ? 'Ver en GitHub' : 'Open GitHub'}
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="keycap rounded-xl border border-[#cfe3d8] bg-white px-4 py-2 text-xs font-bold text-[#1f362a] dark:border-[#2e4538] dark:bg-[#17241c] dark:text-[#e2f1e8]"
                  >
                    {locale === 'es' ? 'Cerrar' : 'Close'}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
