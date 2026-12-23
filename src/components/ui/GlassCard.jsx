/**
 * Dark-navy glassmorphic card with subtle border and gradient hover accent.
 */
export function GlassCard({ children, className = '', hoverable = true }) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-[#081023]/80 p-6 backdrop-blur-md transition-all duration-300 ${
        hoverable
          ? 'hover:border-blue-500/40 hover:bg-[#0b152e]/90 hover:shadow-[0_0_30px_-10px_rgba(59,130,246,0.28)]'
          : ''
      } ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />
      {children}
    </div>
  )
}
