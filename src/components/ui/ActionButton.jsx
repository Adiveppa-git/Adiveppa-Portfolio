import { forwardRef } from 'react'

/**
 * Reusable primary gradient and secondary glass button/anchor component.
 */
export const ActionButton = forwardRef(function ActionButton(
  {
    as = 'button',
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    ...props
  },
  ref,
) {
  const Component = as

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm gap-2',
    md: 'px-6 py-3 text-sm sm:text-base gap-2.5',
  }

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 text-white shadow-[0_10px_30px_-10px_rgba(59,130,246,0.65)] hover:brightness-110 active:scale-[0.99]',
    secondary:
      'border border-slate-700/80 bg-slate-900/70 text-slate-100 backdrop-blur-md hover:border-cyan-400/50 hover:bg-slate-800/80 hover:text-white active:scale-[0.99]',
  }

  return (
    <Component
      ref={ref}
      className={`inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
})
