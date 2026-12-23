import { Award, Calendar, GraduationCap } from 'lucide-react'
import { EDUCATION } from '../../data/education'
import { GlassCard } from '../ui/GlassCard'
import { StaggerContainer, StaggerItem } from '../ui/MotionPrimitives'
import { SectionHeader } from '../ui/SectionHeader'
import { SectionWrapper } from '../ui/SectionWrapper'

export function Education() {
  return (
    <SectionWrapper id="education">
      <SectionHeader
        eyebrow="Education"
        title="Academic Foundation"
        subtitle="Strong quantitative and engineering foundation from secondary studies through final-year Electronics & Communication Engineering."
      />

      <StaggerContainer className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {EDUCATION.map((item) => (
          <StaggerItem key={item.id} className="h-full">
            <GlassCard className="flex h-full flex-col justify-between gap-5">
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/20 via-blue-600/20 to-cyan-500/20 text-cyan-300 ring-1 ring-cyan-400/25">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 font-mono text-xs text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                    {item.period}
                  </span>
                </div>

                <span className="font-mono text-xs font-medium tracking-wider text-cyan-300 uppercase">
                  {item.shortLabel} · {item.status}
                </span>

                <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-slate-100">
                  {item.institution}
                </h3>

                <p className="mt-1 text-xs font-medium text-slate-300">
                  {item.degree}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {item.highlights}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-slate-800/80 pt-4">
                <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
                  <Award className="h-4 w-4 text-violet-400" aria-hidden="true" />
                  {item.scoreLabel}
                </span>
                <span className="bg-gradient-to-r from-violet-300 via-blue-300 to-cyan-300 bg-clip-text font-display text-lg font-bold text-transparent">
                  {item.scoreValue}
                </span>
              </div>
            </GlassCard>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  )
}
