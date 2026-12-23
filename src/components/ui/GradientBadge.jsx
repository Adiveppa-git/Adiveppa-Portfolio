/**
 * Compact pill badge for tech stack tags and category labels.
 */
export function GradientBadge({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-slate-700/70 bg-slate-900/80 px-2.5 py-1 font-mono text-xs font-medium text-slate-300 transition-colors group-hover:border-cyan-500/30 group-hover:text-cyan-200 ${className}`}
    >
      {children}
    </span>
  )
}
