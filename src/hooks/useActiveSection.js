import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Tracks the currently active section ID based on viewport scroll position
 * relative to the fixed header, plus direct URL hash navigation.
 */
export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(() => {
    if (typeof window !== 'undefined') {
      const hashId = window.location.hash.replace(/^#/, '')
      if (hashId && sectionIds.includes(hashId)) {
        return hashId
      }
    }
    return sectionIds[0] || ''
  })

  const clickLockRef = useRef({ id: null, expiresAt: 0 })

  const notifyNavClick = useCallback(
    (id) => {
      if (!sectionIds.includes(id)) return
      clickLockRef.current = {
        id,
        expiresAt: performance.now() + 800,
      }
      setActiveId(id)
    },
    [sectionIds],
  )

  useEffect(() => {
    if (sectionIds.length === 0) return

    let rafId = 0

    const getHeaderHeight = () => {
      const nav = document.querySelector('header nav')
      return nav ? nav.getBoundingClientRect().height : 72
    }

    const resolveActiveSection = () => {
      const elements = sectionIds
        .map((id) => document.getElementById(id))
        .filter(Boolean)

      if (elements.length === 0) return

      const headerHeight = getHeaderHeight()
      const triggerY = headerHeight + 48
      const lock = clickLockRef.current

      if (lock.id && performance.now() < lock.expiresAt) {
        const targetEl = document.getElementById(lock.id)
        if (targetEl) {
          const top = targetEl.getBoundingClientRect().top
          // Keep clicked target active until smooth scroll reaches it
          if (Math.abs(top - (headerHeight + 12)) <= 36) {
            clickLockRef.current = { id: null, expiresAt: 0 }
          } else {
            setActiveId(lock.id)
            return
          }
        }
      } else if (lock.id) {
        clickLockRef.current = { id: null, expiresAt: 0 }
      }

      if (window.scrollY < 40) {
        setActiveId(elements[0].id)
        return
      }

      const atPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4

      if (atPageBottom) {
        setActiveId(elements[elements.length - 1].id)
        return
      }

      let currentId = elements[0].id
      for (const el of elements) {
        const rect = el.getBoundingClientRect()
        if (rect.top <= triggerY) {
          currentId = el.id
        } else {
          break
        }
      }

      setActiveId(currentId)
    }

    const scheduleUpdate = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(() => {
        rafId = 0
        resolveActiveSection()
      })
    }

    const clearLockOnUserInput = () => {
      if (clickLockRef.current.id) {
        clickLockRef.current = { id: null, expiresAt: 0 }
      }
    }

    const onHashChange = () => {
      const hashId = window.location.hash.replace(/^#/, '')
      if (hashId && sectionIds.includes(hashId)) {
        notifyNavClick(hashId)
      } else {
        scheduleUpdate()
      }
    }

    // Initial check + deferred check after layout/hash scroll settles
    resolveActiveSection()
    const settleTimer = window.setTimeout(resolveActiveSection, 150)

    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })
    window.addEventListener('hashchange', onHashChange)
    window.addEventListener('popstate', onHashChange)
    window.addEventListener('wheel', clearLockOnUserInput, { passive: true })
    window.addEventListener('touchstart', clearLockOnUserInput, { passive: true })

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.clearTimeout(settleTimer)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.removeEventListener('hashchange', onHashChange)
      window.removeEventListener('popstate', onHashChange)
      window.removeEventListener('wheel', clearLockOnUserInput)
      window.removeEventListener('touchstart', clearLockOnUserInput)
    }
  }, [sectionIds, notifyNavClick])

  return { activeId, notifyNavClick }
}
