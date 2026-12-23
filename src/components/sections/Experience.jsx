import { Briefcase, Calendar, ExternalLink, Github } from 'lucide-react'
import { EXPERIENCES } from '../../data/experience'
import { GlassCard } from '../ui/GlassCard'
import { GradientBadge } from '../ui/GradientBadge'
import { StaggerContainer, StaggerItem } from '../ui/MotionPrimitives'
import { SectionHeader } from '../ui/SectionHeader'
import { SectionWrapper } from '../ui/SectionWrapper'

export function Experience() {
  return (
    <SectionWrapper id="experience">
      <SectionHeader
        eyebrow="Experience"
        title="Applied AI & ML Internships"
        subtitle="Hands-on industry internships building machine learning models, RAG pipelines, and RESTful AI services."
      />

      <StaggerContainer className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-5 before:hidden before:w-px before:bg-gradient-to-b before:from-violet-500/60 before:via-blue-500/50 before:to-cyan-500/20 md:before:block">
        {EXPERIENCES.map((exp) => (
          <StaggerItem key={exp.id} className="relative md:pl-14">
            {/* Timeline Node */}
            <div
              className="absolute top-7 left-3 hidden h-4 w-4 items-center justify-center rounded-full border border-cyan-400/60 bg-[#030712] shadow-[0_0_14px_rgba(6,182,212,0.7)] md:flex"
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            </div>

            <GlassCard className="p-6 sm:p-7">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-start">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-0.5 font-mono text-xs font-medium text-cyan-300">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-cyan-400"
                        aria-hidden="true"
                      />
                      {exp.status}
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {exp.mode}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-slate-50">
                    {exp.role}
                  </h3>
                  <p className="flex items-center gap-2 text-sm font-medium text-cyan-300 sm:text-base">
                    <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{exp.organization}</span>
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/70 bg-slate-900/70 px-3 py-1.5 font-mono text-xs text-slate-200">
                    <Calendar className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                    {exp.period}
                  </span>

                  {exp.repoUrl && (
                    <a
                      href={exp.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Internship Repository</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {exp.projectTitle && (
                <p className="mt-4 text-sm font-semibold text-slate-200">
                  Focus Project:{' '}
                  <span className="text-blue-300">{exp.projectTitle}</span>
                </p>
              )}

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
                {exp.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <GradientBadge key={tech}>{tech}</GradientBadge>
                ))}
              </div>
            </GlassCard>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  )
}
