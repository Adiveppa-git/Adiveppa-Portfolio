/**
 * Consistent outer container and vertical rhythm for all portfolio sections.
 */
export function SectionWrapper({ id, children, className = '' }) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-20 border-t border-slate-800/40 py-20 sm:py-24 lg:py-28 ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  )
}
