import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';

const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'backend', label: 'Backend & Workflows' },
  { id: 'ai', label: 'AI & Integrations' },
];

interface ResilientProjectImageProps {
  src: string;
  alt: string;
  title: string;
  fit?: 'cover' | 'contain';
}

const ResilientProjectImage: React.FC<ResilientProjectImageProps> = ({
  src,
  alt,
  title,
  fit = 'cover',
}) => {
  const [hasError, setHasError] = useState(false);
  const imageFit = fit === 'contain' ? 'object-contain' : 'object-cover';

  if (hasError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-900 dark:to-zinc-800 p-6 text-center">
        <Layers className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-2" aria-hidden="true" />
        <span className="font-display text-sm font-semibold text-zinc-800 dark:text-zinc-200">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full ${imageFit} transition-transform duration-300 ease-out group-hover:scale-[1.03]`}
    />
  );
};

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const openProject = (project: ProjectItem) => {
    setSelectedImageIndex(0);
    setSelectedProject(project);
  };

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-16 sm:py-20 border-t border-zinc-200 dark:border-zinc-800">
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10 2xl:px-12">
        {/* Header + Filter Controls */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-zinc-200 dark:border-zinc-800"
        >
          <div className="min-w-0 max-w-2xl">
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              02. Projects
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
              Internal applications, order processing, and task workflows.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex max-w-full min-w-0 flex-nowrap items-center gap-x-4 overflow-x-auto overscroll-x-contain self-start border-b border-zinc-200 pb-1 dark:border-zinc-800 sm:gap-x-6 md:max-w-[58%] md:self-auto"
          >
            {PROJECT_FILTERS.map((tab) => {
              const isActive = filter === tab.id;
              const projectCount =
                tab.id === 'all'
                  ? PROJECTS.length
                  : PROJECTS.filter((project) => project.category === tab.id).length;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.id)}
                  aria-label={`${tab.label}, ${projectCount} projects`}
                  className={`relative inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap pb-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'text-blue-700 dark:text-blue-300'
                      : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-project-filter"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-blue-600 dark:bg-blue-400"
                    />
                  )}
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-blue-600 dark:text-blue-400' : 'text-zinc-400 dark:text-zinc-500'
                    }`}
                  >
                    {String(projectCount).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Uniform Project Showcase Grid */}
        <div className="mt-10 grid auto-rows-fr grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6 xl:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <motion.article
              layout
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.06, 0.2), ease: [0.16, 1, 0.3, 1] }}
              className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/75 dark:hover:border-zinc-700"
            >
              {/* Media Frame */}
              <button
                type="button"
                onClick={() => openProject(project)}
                aria-label={`Inspect ${project.title} architecture`}
                className="relative aspect-[2/1] w-full cursor-pointer overflow-hidden bg-zinc-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:bg-zinc-950"
              >
                <ResilientProjectImage
                  src={project.images[0].src}
                  alt={project.images[0].alt}
                  title={project.title}
                />
              </button>

              {/* Editorial Card Content */}
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    <span className="font-mono tabular-nums">{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="line-clamp-1 min-w-0">{project.kicker}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {project.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {project.summary}
                  </p>

                  <div className="mt-3 max-h-5 overflow-hidden flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-zinc-600 dark:text-zinc-400">
                    {project.stack.map((tech, idx) => (
                      <React.Fragment key={tech}>
                        <span>{tech}</span>
                        {idx < project.stack.length - 1 && (
                          <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
                            /
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-200/80 dark:border-zinc-800/80 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => openProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
                  >
                    <span>Inspect Architecture</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 whitespace-nowrap shrink-0"
                    >
                      Live Reference
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Inspection Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 backdrop-blur-xs p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[#FAF9F6] dark:bg-zinc-900 p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950">
                <ResilientProjectImage
                  key={selectedProject.images[selectedImageIndex].src}
                  src={selectedProject.images[selectedImageIndex].src}
                  alt={selectedProject.images[selectedImageIndex].alt}
                  title={selectedProject.title}
                  fit="contain"
                />
              </div>

              {selectedProject.images.length > 1 && (
                <div className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="Project screenshots">
                  {selectedProject.images.map((image, index) => (
                    <button
                      key={image.src}
                      type="button"
                      onClick={() => setSelectedImageIndex(index)}
                      aria-label={`View screenshot ${index + 1}: ${image.alt}`}
                      aria-pressed={selectedImageIndex === index}
                      className={`shrink-0 overflow-hidden rounded-lg border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                        selectedImageIndex === index
                          ? 'border-blue-600 dark:border-blue-400'
                          : 'border-zinc-200 dark:border-zinc-700'
                      }`}
                    >
                      <img
                        src={image.src}
                        alt=""
                        className="h-14 w-24 object-cover sm:h-16 sm:w-28"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-6 flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                <span className="font-mono tabular-nums">{selectedProject.year}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.kicker}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                {selectedProject.summary}
              </p>

              <div className="mt-6 pt-5 border-t border-zinc-200 dark:border-zinc-800">
                <h4 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                  System Architecture
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {selectedProject.architecture}
                </p>
              </div>

              <div className="mt-5">
                <h4 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                  Key Engineering Highlights
                </h4>
                <ul className="mt-2 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-blue-600 dark:text-blue-400 font-bold">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-zinc-600 dark:text-zinc-400">
                  {selectedProject.stack.map((tech, idx) => (
                    <React.Fragment key={tech}>
                      <span>{tech}</span>
                      {idx < selectedProject.stack.length - 1 && (
                        <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-600">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Visit Portfolio Reference</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
