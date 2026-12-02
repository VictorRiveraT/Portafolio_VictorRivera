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
import { PROFILE, PROJECTS } from '../data/portfolio';
import type { Locale, ProjectCategory, ProjectItem } from '../types';
import { ProjectDiagram } from './ProjectDiagram';

interface ProjectsSectionProps {
  locale: Locale;
}

type FilterOption = 'all' | 'featured' | ProjectCategory;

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

  const filters: { id: FilterOption; label: { es: string; en: string } }[] = [
    { id: 'all', label: { es: `Todos (${PROJECTS.length})`, en: `All (${PROJECTS.length})` } },
    { id: 'featured', label: { es: 'Destacados (3)', en: 'Featured (3)' } },
    { id: 'architecture', label: { es: 'Arquitectura & Web', en: 'Architecture & Web' } },
    { id: 'ml', label: { es: 'ML & NLP', en: 'ML & NLP' } },
    { id: 'systems', label: { es: 'IoT, Cripto & Compiladores', en: 'IoT, Crypto & Compilers' } },
  ];

  return (
    <section
      id="proyectos"
      className="border-b border-slate-200/80 py-14 sm:py-18 dark:border-white/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-sky-400">
              03 · {locale === 'es' ? 'Proyectos' : 'Projects'}
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              {locale === 'es'
                ? 'Proyectos Académicos y de Ingeniería'
                : 'Academic & Engineering Projects'}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              {locale === 'es'
                ? 'Haz clic en cualquier tarjeta para ver arquitectura, aportes y detalles completos.'
                : 'Click any card to explore architecture, contributions, and full details.'}
            </p>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-blue-400 hover:text-blue-700 sm:self-auto dark:border-white/10 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-sky-400/60 dark:hover:text-sky-300"
          >
            <Github className="h-4 w-4" />
            <span>@{PROFILE.githubHandle}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Category Filters */}
        <div className="mt-6 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                filter === item.id
                  ? 'bg-slate-900 text-white shadow-sm dark:bg-sky-500 dark:text-slate-950'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-white/25 dark:hover:text-white'
              }`}
            >
              {item.label[locale]}
            </button>
          ))}
        </div>

        {/* Compact Clickable Project Cards */}
        <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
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
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-blue-400 hover:shadow-xl hover:shadow-blue-500/10 focus:outline-none focus:ring-2 focus:ring-sky-500 dark:border-white/10 dark:bg-[#0d1323] dark:hover:border-sky-400/60 dark:hover:shadow-sky-500/10"
            >
              <ProjectDiagram project={project} />

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-[11px] font-medium text-blue-700 dark:text-sky-400">
                    {project.course[locale]}
                  </span>
                  {project.featured && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                      <Sparkles className="h-2.5 w-2.5" />
                      {locale === 'es' ? 'Top' : 'Featured'}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-display text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-700 dark:text-white dark:group-hover:text-sky-300">
                  {project.title[locale]}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.tagline[locale]}
                </p>

                {/* Languages + Stack Badges */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.languages.map((lang) => (
                    <span
                      key={lang}
                      className="inline-flex items-center gap-1 rounded-md border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-sky-800 dark:border-sky-400/30 dark:bg-sky-400/15 dark:text-sky-300"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-500 dark:bg-sky-400" />
                      {lang}
                    </span>
                  ))}
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Footer Action Bar */}
                <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5 text-xs dark:border-white/10">
                  <span className="inline-flex items-center gap-1 font-semibold text-blue-700 transition group-hover:translate-x-0.5 dark:text-sky-400">
                    {locale === 'es' ? 'Ver detalles' : 'View details'}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-sky-400/60 dark:hover:text-sky-300"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/15 dark:bg-[#0d1323]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative">
              <ProjectDiagram project={selectedProject} />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Cerrar detalle del proyecto"
                className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/80 text-white transition hover:bg-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-blue-700 dark:text-sky-400">
                <span>{selectedProject.course[locale]}</span>
                <span>·</span>
                <span>{selectedProject.term}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" />
                  {selectedProject.role[locale]} ({selectedProject.teamSize})
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white"
              >
                {selectedProject.title[locale]}
              </h3>

              {selectedProject.metrics && (
                <div className="mt-3 inline-block rounded-lg border border-sky-500/25 bg-sky-500/10 px-3 py-1.5 font-mono text-xs font-medium text-sky-900 dark:text-sky-300">
                  {selectedProject.metrics[locale]}
                </div>
              )}

              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {selectedProject.summary[locale]}
              </p>

              {/* Highlights */}
              <div className="mt-5">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {locale === 'es' ? 'Aportes y Evidencias Clave' : 'Key Contributions & Evidence'}
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {selectedProject.highlights[locale].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Languages & Technologies */}
              <div className="mt-6 grid gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 dark:border-white/10 dark:bg-white/[0.03]">
                <div>
                  <h4 className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Code2 className="h-3.5 w-3.5 text-sky-500" />
                    {locale === 'es' ? 'Lenguajes' : 'Languages'}
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedProject.languages.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-md border border-sky-500/30 bg-sky-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-sky-800 dark:text-sky-300"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Wrench className="h-3.5 w-3.5 text-indigo-400" />
                    {locale === 'es' ? 'Frameworks y Herramientas' : 'Frameworks & Tools'}
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4 dark:border-white/10">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-blue-400 dark:border-white/15 dark:text-slate-200 dark:hover:border-sky-400"
                  >
                    <ExternalLink className="h-4 w-4" />
                    {locale === 'es' ? 'Demo en vivo' : 'Live Demo'}
                  </a>
                )}

                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
                  >
                    <Github className="h-4 w-4" />
                    {locale === 'es' ? 'Ver en GitHub' : 'Open GitHub'}
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"
                >
                  {locale === 'es' ? 'Cerrar' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
