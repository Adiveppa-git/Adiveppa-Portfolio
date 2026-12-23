import { BrainCircuit, GraduationCap, MapPin, ScanFace, ServerCog, Sparkles, Briefcase } from 'lucide-react'
import { PROFILE } from '../../data/profile'
import { GlassCard } from '../ui/GlassCard'
import { GradientBadge } from '../ui/GradientBadge'
import { FadeIn, StaggerContainer, StaggerItem } from '../ui/MotionPrimitives'
import { SectionHeader } from '../ui/SectionHeader'
import { SectionWrapper } from '../ui/SectionWrapper'

const FOCUS_ICONS = {
  'ml-dl': BrainCircuit,
  cv: ScanFace,
  'rag-nlp': Sparkles,
  'backend-edge': ServerCog,
}

const HIGHLIGHT_ICONS = [GraduationCap, Briefcase, MapPin]

export function About() {
  const { about } = PROFILE

  return (
    <SectionWrapper id="about">
      <SectionHeader
        eyebrow={about.eyebrow}
        title={about.title}
        subtitle="Combining strong academic foundations in Electronics & Communication Engineering with applied AI/ML development."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Professional Summary & Key Facts */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <FadeIn>
            <GlassCard hoverable={false} className="space-y-4">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm leading-relaxed text-slate-300 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </GlassCard>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 gap-3.5">
            {about.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx] || Sparkles
              return (
                <StaggerItem key={item.label}>
                  <GlassCard className="flex items-start gap-4 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 text-cyan-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                        {item.label}
                      </p>
                      <p className="mt-0.5 font-display text-base font-semibold text-slate-100">
                        {item.value}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  </GlassCard>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>

        {/* Right: Core Engineering Focus Areas */}
        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {about.focusAreas.map((area) => {
            const Icon = FOCUS_ICONS[area.id] || BrainCircuit
            return (
              <StaggerItem key={area.id} className="h-full">
                <GlassCard className="flex h-full flex-col justify-between gap-5">
                  <div>
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/20 via-blue-600/20 to-cyan-500/20 text-cyan-300 ring-1 ring-cyan-400/25">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-slate-100">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {area.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {area.tags.map((tag) => (
                      <GradientBadge key={tag}>{tag}</GradientBadge>
                    ))}
                  </div>
                </GlassCard>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </SectionWrapper>
  )
}
