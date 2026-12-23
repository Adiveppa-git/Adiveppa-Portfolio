import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { NAV_LINKS } from '../../data/navigation'
import { PROFILE } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { ActionButton } from '../ui/ActionButton'

const SECTION_IDS = NAV_LINKS.map((item) => item.id)

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { activeId, notifyNavClick } = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const scrollToSection = (e, id) => {
    e.preventDefault()
    notifyNavClick(id)
    setMobileOpen(false)

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const behavior = prefersReducedMotion ? 'auto' : 'smooth'

    if (id === 'home') {
      window.history.pushState(null, '', '#home')
      window.scrollTo({ top: 0, behavior })
      return
    }

    const target = document.getElementById(id)
    if (!target) return

    const nav = document.querySelector('header nav')
    const navHeight = nav ? nav.getBoundingClientRect().height : 72
    const targetTop =
      window.scrollY + target.getBoundingClientRect().top - (navHeight + 8)

    window.history.pushState(null, '', `#${id}`)
    window.scrollTo({ top: Math.max(0, targetTop), behavior })
  }

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 border-b backdrop-blur-md [transform:translateZ(0)] transition-colors duration-300 ${
        scrolled
          ? 'border-slate-800/80 bg-[#030712]/90 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'border-transparent bg-[#030712]/65'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-18 sm:px-8"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, 'home')}
          className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-blue-600 to-cyan-500 font-display text-sm font-bold text-white shadow-[0_0_20px_-4px_rgba(59,130,246,0.7)] transition-transform duration-200 group-hover:scale-105">
            {PROFILE.monogram}
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-slate-100 sm:text-lg">
            {PROFILE.shortName}
            <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              .ai
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-lg px-2.5 py-2 text-[13px] font-medium whitespace-nowrap transition-colors duration-200 xl:px-3 xl:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                    isActive
                      ? 'text-cyan-300'
                      : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Desktop Resume CTA & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <ActionButton
            as="a"
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            variant="secondary"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <Download className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            <span>Resume</span>
          </ActionButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-200 transition-colors hover:border-slate-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-slate-800/80 bg-[#050a18]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-cyan-500/10 text-cyan-300'
                        : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                )
              })}

              <div className="mt-3 border-t border-slate-800/80 pt-3">
                <ActionButton
                  as="a"
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  variant="primary"
                  size="sm"
                  className="w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </ActionButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
