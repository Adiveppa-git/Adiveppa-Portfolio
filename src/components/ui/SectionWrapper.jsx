/**
 * Consistent outer container and vertical rhythm for all portfolio sections.
 */
export function SectionWrapper({ id, children, className = '' }) {
  return (
    <section
      id={id}
      className={`relative border-t border-slate-800/40 pt-3 pb-16 sm:pt-4 sm:pb-20 lg:pt-5 lg:pb-24 ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  )
}
