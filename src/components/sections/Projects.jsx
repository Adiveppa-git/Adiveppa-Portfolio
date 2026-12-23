import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  FolderGit2,
  Github,
  Layers,
  X,
} from 'lucide-react'
import { MINI_PROJECTS, PROJECTS } from '../../data/projects'
import { ActionButton } from '../ui/ActionButton'
import { GlassCard } from '../ui/GlassCard'
import { GradientBadge } from '../ui/GradientBadge'
import { SectionHeader } from '../ui/SectionHeader'
import { SectionWrapper } from '../ui/SectionWrapper'

const CARD_ACTION_BASE =
  'inline-flex h-9 items-center justify-center gap-1 rounded-lg px-2.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400'

function ProjectCard({ project, index, onSelect }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
      className="h-full"
    >
      <GlassCard className="flex h-full flex-col justify-between gap-5 p-5 sm:p-6">
        <div>
          {/* Project Thumbnail */}
          <div className="mb-5 overflow-hidden rounded-xl border border-slate-800/90 bg-[#050a18]">
            <img
              src={project.thumbnail}
              alt={project.thumbnailAlt}
              width={640}
              height={360}
              loading="lazy"
              decoding="async"
              className="aspect-[16/9] w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>

          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-violet-300">
              <Layers className="h-3 w-3" aria-hidden="true" />
              {project.category}
            </span>
            <span className="font-mono text-[11px] text-slate-400">
              {project.status}
            </span>
          </div>

          <h3 className="font-display text-xl font-bold leading-snug text-slate-100">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
            {project.summary}
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <GradientBadge key={tech}>{tech}</GradientBadge>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-800/80 pt-4">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className={`${CARD_ACTION_BASE} border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 hover:border-cyan-400/60 hover:bg-cyan-500/15 hover:text-cyan-200`}
            >
              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Project Details</span>
            </button>

            <div className="flex items-center gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${CARD_ACTION_BASE} bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:brightness-110`}
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} repository on GitHub`}
                className={`${CARD_ACTION_BASE} border border-slate-700/80 bg-slate-900/80 text-slate-200 hover:border-cyan-400/50 hover:text-white`}
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </GlassCard>
    </motion.article>
  )
}

export function Projects() {
  const [activeProject, setActiveProject] = useState(null)

  useEffect(() => {
    if (!activeProject) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeProject])

  return (
    <SectionWrapper id="projects">
      <SectionHeader
        eyebrow="Projects"
        title="Featured AI/ML & Full-Stack Projects"
        subtitle="Four core engineering projects spanning Retrieval-Augmented Generation (RAG), cyber fraud detection, computer vision biometrics, and full-stack ML systems."
      />

      {/* Main Projects Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {PROJECTS.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={idx}
            onSelect={setActiveProject}
          />
        ))}
      </div>

      {/* Mini Projects Subsection */}
      {MINI_PROJECTS.length > 0 && (
        <div className="mt-14 border-t border-slate-800/70 pt-10">
          <div className="mb-8 flex flex-col gap-2">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-medium tracking-wider text-cyan-300 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
              Mini Projects
            </span>
            <h3 className="font-display text-2xl font-bold tracking-tight text-slate-100">
              Additional Engineering Mini Projects
            </h3>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-400">
              Focused full-stack and applied backend implementations built alongside core projects.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {MINI_PROJECTS.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onSelect={setActiveProject}
              />
            ))}
          </div>
        </div>
      )}

      {/* Accessible Project Details Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#081023] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/80 text-slate-300 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="pr-10">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-300">
                  {activeProject.category} · {activeProject.status}
                </span>

                {activeProject.projectType && (
                  <p className="mt-2 font-mono text-xs text-slate-400">
                    Project Type: <span className="text-slate-200">{activeProject.projectType}</span>
                  </p>
                )}

                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl font-bold text-slate-50"
                >
                  {activeProject.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {activeProject.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-800 pt-5">
                <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Key Implementation Details
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-300">
                  {activeProject.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Technologies Used
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeProject.technologies.map((tech) => (
                    <GradientBadge key={tech}>{tech}</GradientBadge>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
                <span className="font-mono text-xs text-slate-400">
                  Repo: Adiveppa-git/{activeProject.repoName}
                </span>
                <ActionButton
                  as="a"
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="sm"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>Open on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ActionButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  )
}
