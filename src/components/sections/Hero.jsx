import { motion } from 'framer-motion'
import {
  ArrowRight,
  Cpu,
  Database,
  Download,
  Github,
  Linkedin,
  MapPin,
  ScanEye,
} from 'lucide-react'
import { PROFILE } from '../../data/profile'
import { ActionButton } from '../ui/ActionButton'

const FLOATING_CHIPS = [
  {
    id: 'pytorch',
    label: 'PyTorch · Scikit-learn',
    icon: Cpu,
    position: '-left-4 top-6 sm:-left-6 sm:top-8',
    delay: 0,
  },
  {
    id: 'cv',
    label: 'OpenCV · YuNet · SFace',
    icon: ScanEye,
    position: '-right-3 top-1/2 -translate-y-1/2 sm:-right-5',
    delay: 0.9,
  },
  {
    id: 'rag',
    label: 'RAG · FastAPI · ChromaDB',
    icon: Database,
    position: 'left-4 -bottom-4 sm:left-6',
    delay: 1.6,
  },
]

const EASE_OUT = [0.22, 1, 0.36, 1]

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Animated gradient backdrop */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="bg-grid-pattern absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_55%,transparent_100%)]" />
        <div className="animate-gradient-drift absolute -top-36 -left-32 h-[28rem] w-[28rem] rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="animate-gradient-drift absolute top-1/4 -right-28 h-[26rem] w-[26rem] rounded-full bg-cyan-500/16 blur-[120px] [animation-delay:-6s]" />
        <div className="animate-gradient-drift absolute -bottom-32 left-1/3 h-[24rem] w-[24rem] rounded-full bg-blue-600/18 blur-[120px] [animation-delay:-12s]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left column: Intro, Heading, Supporting copy, CTAs, Socials */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-800 bg-[#091124]/90 px-3.5 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md"
          >
            <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            <span>{PROFILE.location}</span>
            <span className="text-slate-600" aria-hidden="true">
              •
            </span>
            <span className="text-cyan-300">{PROFILE.availability}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
            className="font-display text-2xl font-semibold tracking-tight text-slate-200 sm:text-3xl"
          >
            {PROFILE.greeting}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT }}
            className="mt-2 bg-gradient-to-r from-violet-300 via-blue-400 to-cyan-300 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl lg:text-6xl lg:leading-[1.08]"
          >
            {PROFILE.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
          >
            {PROFILE.heroDescription}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32, ease: EASE_OUT }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <ActionButton as="a" href="#projects" variant="primary">
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ActionButton>

            <ActionButton
              as="a"
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              variant="secondary"
            >
              <Download className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              <span>Download Resume</span>
            </ActionButton>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: EASE_OUT }}
            className="mt-8 flex items-center gap-3"
          >
            <span className="font-mono text-xs tracking-wider text-slate-400 uppercase">
              Connect
            </span>
            <span className="h-px w-6 bg-slate-800" aria-hidden="true" />
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile of Adiveppa Dundappa Mamadapur"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#091124]/80 text-slate-300 transition-all duration-200 hover:border-cyan-400/50 hover:text-white hover:shadow-[0_0_20px_-6px_rgba(6,182,212,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              <Github className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile of Adiveppa Dundappa Mamadapur"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-[#091124]/80 text-slate-300 transition-all duration-200 hover:border-blue-400/50 hover:text-white hover:shadow-[0_0_20px_-6px_rgba(59,130,246,0.6)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              <Linkedin className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        {/* Right column: Profile Image & Subtle Floating Technical Chips */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.18, ease: EASE_OUT }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <div className="relative w-full max-w-[276px] sm:max-w-[300px]">
            {/* Ambient halo behind portrait frame */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-[2.25rem] bg-gradient-to-tr from-violet-600/30 via-blue-500/20 to-cyan-400/30 blur-2xl"
              aria-hidden="true"
            />

            {/* Premium rounded portrait frame with dark-navy inner bezel preserving original photo appearance */}
            <div className="relative rounded-3xl bg-gradient-to-br from-violet-500/60 via-blue-500/40 to-cyan-400/60 p-[2px] shadow-[0_20px_60px_-15px_rgba(6,182,212,0.3)]">
              <div className="rounded-[1.4rem] bg-[#070d1f] p-1.5">
                <img
                  src={PROFILE.profileImage}
                  alt={PROFILE.profileImageAlt}
                  width={PROFILE.profileImageWidth}
                  height={PROFILE.profileImageHeight}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="aspect-[276/354] w-full rounded-[1.05rem] object-cover object-top"
                />
              </div>
            </div>

            {/* Subtle floating technical elements */}
            {FLOATING_CHIPS.map((chip) => {
              const Icon = chip.icon
              return (
                <motion.div
                  key={chip.id}
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: chip.delay,
                  }}
                  className={`pointer-events-none absolute hidden items-center gap-2 rounded-xl border border-slate-700/70 bg-[#081023]/90 px-3 py-2 font-mono text-xs font-medium text-slate-200 shadow-lg backdrop-blur-md sm:flex ${chip.position}`}
                  aria-hidden="true"
                >
                  <Icon className="h-3.5 w-3.5 text-cyan-400" />
                  <span>{chip.label}</span>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
