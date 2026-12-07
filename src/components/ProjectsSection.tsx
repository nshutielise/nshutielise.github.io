import { useState } from 'react';
import { ArrowUpRight, BarChart3, Code2, Expand, X } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '../types/portfolio';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

type CategoryFilter = 'all' | ProjectCategory;

const CATEGORY_LABELS: Record<CategoryFilter, string> = {
  all: 'All Projects',
  geospatial: 'Geospatial & GeoAI',
  'business-intelligence': 'Business Intelligence',
  'data-science': 'Data Science',
  'ai-architecture': 'Applied AI',
};

function ProjectThumbnail({
  src,
  alt,
  title,
}: {
  src?: string;
  alt: string;
  title: string;
}) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div className="w-full h-full bg-slate-100 flex flex-col items-center justify-center p-6 text-center">
        <BarChart3 className="w-8 h-8 text-slate-400 mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-slate-500 line-clamp-2">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = projects.filter((p) =>
    activeCategory === 'all' ? true : p.category === activeCategory
  );

  return (
    <section id="projects" className="py-20 md:py-24 bg-white border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-mono text-blue-700 mb-2">
              Selected Works
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
              Featured Projects &amp; Dashboards
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {(Object.keys(CATEGORY_LABELS) as CategoryFilter[])
              .filter(
                (cat) =>
                  cat === 'all' || projects.some((proj) => proj.category === cat)
              )
              .map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md"
            >
              <div>
                <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden border-b border-slate-200">
                  <ProjectThumbnail
                    src={project.imageUrl}
                    alt={`${project.title} preview`}
                    title={project.title}
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect ${project.title}`}
                    className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-white/95 border border-slate-200 text-slate-700 hover:text-blue-700 flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity cursor-pointer"
                  >
                    <Expand className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="p-6">
                  <p className="text-xs font-mono text-slate-500 mb-2">
                    {CATEGORY_LABELS[project.category]}
                    <span aria-hidden="true"> · </span>
                    <span>{project.techStack.slice(0, 3).join(' · ')}</span>
                  </p>
                  <h3 className="font-display text-lg font-semibold text-slate-900 mb-2.5 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center gap-5 text-xs font-semibold">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-800 whitespace-nowrap"
                  >
                    Live Dashboard
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-700 hover:text-slate-900 whitespace-nowrap"
                  >
                    <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                    GitHub Repository
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="ml-auto text-slate-500 hover:text-slate-900 cursor-pointer whitespace-nowrap"
                >
                  Details
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
              <div>
                <p className="text-xs font-mono text-slate-500">
                  {CATEGORY_LABELS[selectedProject.category]}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-xl font-semibold text-slate-900"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project preview"
                className="w-10 h-10 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-100 max-h-[60vh] overflow-hidden flex items-center justify-center border-b border-slate-200">
              {selectedProject.imageUrl ? (
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[60vh] object-contain"
                />
              ) : (
                <div className="py-20 text-sm text-slate-500">
                  No preview image attached
                </div>
              )}
            </div>

            <div className="p-6 space-y-4">
              <p className="text-sm text-slate-700 leading-relaxed">
                {selectedProject.summary}
              </p>
              <p className="text-xs font-mono text-slate-500">
                Stack: {selectedProject.techStack.join(' · ')}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
                  >
                    Open Live Dashboard
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                  >
                    View GitHub Code
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
