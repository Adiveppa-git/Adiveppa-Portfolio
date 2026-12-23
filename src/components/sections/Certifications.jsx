import { BadgeCheck, BookOpenCheck, ExternalLink } from 'lucide-react'
import { CERTIFICATIONS } from '../../data/certifications'
import { GlassCard } from '../ui/GlassCard'
import { StaggerContainer, StaggerItem } from '../ui/MotionPrimitives'
import { SectionHeader } from '../ui/SectionHeader'
import { SectionWrapper } from '../ui/SectionWrapper'

export function Certifications() {
  return (
    <SectionWrapper id="certifications">
      <SectionHeader
        eyebrow="Certifications"
        title="Completed Courses & Credentials"
        subtitle="Structured training across artificial intelligence fundamentals, Python programming, and data structures."
      />

      <StaggerContainer className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {CERTIFICATIONS.map((cert) => (
          <StaggerItem key={cert.id} className="h-full">
            <GlassCard className="flex h-full flex-col justify-between gap-4">
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/10 text-violet-300">
                    <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-md border border-slate-700/80 bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-300">
                    {cert.credentialType}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold leading-snug text-slate-100">
                  {cert.title}
                </h3>

                <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-cyan-300">
                  <BookOpenCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{cert.issuer}</span>
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {cert.details}
                </p>
              </div>

              <div className="border-t border-slate-800/80 pt-4">
                <a
                  href={cert.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${cert.title} certificate PDF`}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3.5 text-xs font-medium whitespace-nowrap text-cyan-300 transition-colors hover:border-cyan-400/60 hover:bg-cyan-500/15 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <span>View Certificate</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </GlassCard>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  )
}
