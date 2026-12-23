import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { PROFILE } from '../../data/profile'
import { ActionButton } from '../ui/ActionButton'
import { GlassCard } from '../ui/GlassCard'
import { FadeIn } from '../ui/MotionPrimitives'
import { SectionHeader } from '../ui/SectionHeader'
import { SectionWrapper } from '../ui/SectionWrapper'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [statusMessage, setStatusMessage] = useState('')

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setStatusMessage(`Email: ${PROFILE.email}`)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      formState.subject.trim() || `Portfolio Inquiry from ${formState.name.trim() || 'Visitor'}`,
    )
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\n${formState.message.trim()}`,
    )
    setStatusMessage('Opening your default email client to send the message...')
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
  }

  return (
    <SectionWrapper id="contact">
      <SectionHeader
        eyebrow="Contact"
        title="Let's Connect"
        subtitle="Open to entry-level AI/ML Engineer roles, internships, and collaborative machine learning or computer vision projects."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Direct Contact Channels */}
        <FadeIn className="flex flex-col gap-4 lg:col-span-5">
          <GlassCard className="space-y-5">
            <div>
              <p className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                Direct Email
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition-colors hover:text-cyan-200 sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="border-t border-slate-800/80 pt-4">
              <p className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                Phone & Location
              </p>
              <div className="mt-2.5 space-y-2 text-sm text-slate-300">
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <Phone className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </a>
                <p className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-violet-400" aria-hidden="true" />
                  <span>{PROFILE.location}, India</span>
                </p>
              </div>
            </div>

            <div className="border-t border-slate-800/80 pt-4">
              <p className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                Profiles & Resume
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <span className="flex items-center gap-2.5">
                    <Github className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                    <span>GitHub · Adiveppa-git</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-blue-400/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <span className="flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />
                    <span>LinkedIn Profile</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="flex items-center justify-between rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-3 text-sm font-medium text-slate-100 transition-colors hover:border-violet-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                >
                  <span className="flex items-center gap-2.5">
                    <Download className="h-4 w-4 text-violet-400" aria-hidden="true" />
                    <span>Download Resume (PDF)</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </a>
              </div>
            </div>
          </GlassCard>
        </FadeIn>

        {/* Right: Email Composer Form */}
        <FadeIn delay={0.08} className="lg:col-span-7">
          <GlassCard hoverable={false} className="h-full p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-slate-100">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Fill out the details below to compose a pre-addressed email in your mail client.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Recruiter or Collaborator"
                    className="w-full rounded-xl border border-slate-700/80 bg-[#050a18]/90 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-slate-300"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-700/80 bg-[#050a18]/90 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formState.subject}
                  onChange={handleChange}
                  placeholder="AI/ML Engineer Opportunity or Collaboration"
                  className="w-full rounded-xl border border-slate-700/80 bg-[#050a18]/90 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Share role details, project scope, or interview availability..."
                  className="w-full resize-y rounded-xl border border-slate-700/80 bg-[#050a18]/90 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <ActionButton type="submit" variant="primary">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Compose Email</span>
                </ActionButton>

                {statusMessage && (
                  <p role="status" className="text-xs font-medium text-cyan-300">
                    {statusMessage}
                  </p>
                )}
              </div>
            </form>
          </GlassCard>
        </FadeIn>
      </div>
    </SectionWrapper>
  )
}
