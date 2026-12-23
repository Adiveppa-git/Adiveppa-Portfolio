import { ArrowUpRight, CheckCircle2, Trophy } from 'lucide-react'
import { ACHIEVEMENTS } from '../../data/achievements'
import { GlassCard } from '../ui/GlassCard'
import { StaggerContainer, StaggerItem } from '../ui/MotionPrimitives'
import { SectionHeader } from '../ui/SectionHeader'
import { SectionWrapper } from '../ui/SectionWrapper'

export function Achievements() {
  return (
    <SectionWrapper id="achievements">
      <SectionHeader
        eyebrow="Achievements"
        title="Verified Milestones & Recognition"
        subtitle="Documented internship selections, end-to-end engineering deliveries, and consistent academic performance."
      />

      <StaggerContainer className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {ACHIEVEMENTS.map((achievement) => (
          <StaggerItem key={achievement.id} className="h-full">
            <GlassCard className="flex h-full flex-col justify-between gap-4">
              <div>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-0.5 font-mono text-xs font-medium text-cyan-300">
                    <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                    {achievement.category}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {achievement.date}
                  </span>
                </div>

                <h3 className="flex items-start gap-2 font-display text-lg font-bold text-slate-100">
                  <CheckCircle2
                    className="mt-1 h-4.5 w-4.5 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{achievement.title}</span>
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {achievement.description}
                </p>
              </div>

              {achievement.proofUrl && (
                <div className="border-t border-slate-800/80 pt-3">
                  <a
                    href={achievement.proofUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  >
                    <span>{achievement.proofLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </GlassCard>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  )
}
