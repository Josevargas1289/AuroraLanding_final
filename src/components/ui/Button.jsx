export default function Button({ as: Comp = 'button', variant = 'primary', className = '', ...props }) {
  const base = 'inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-skola-cyan/60 disabled:opacity-60 disabled:cursor-not-allowed'
  const variants = {
    primary: 'bg-skola-cyan text-skola-bg hover:brightness-110 shadow-soft',
    secondary: 'bg-skola-indigo text-skola-text hover:brightness-110 shadow-soft',
    outline: 'border border-skola-border bg-transparent text-skola-text hover:bg-skola-surface/60',
    ghost: 'bg-transparent text-skola-text/80 hover:text-skola-text hover:bg-skola-surface/50'
  }
  return <Comp className={`${base} ${variants[variant]} ${className}`} {...props} />
}
