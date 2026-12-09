const variants = {
  primary: 'bg-primary text-white hover:bg-primary/90 border-transparent',
  secondary: 'bg-card text-ink border-line hover:border-primary/60 hover:bg-line/40',
  ghost: 'bg-transparent text-muted border-transparent hover:text-ink hover:bg-line/40',
  danger: 'bg-danger/10 text-danger border-danger/30 hover:bg-danger/20',
  accent: 'bg-accent/10 text-accent border-accent/30 hover:bg-accent/20',
}
const sizes = { sm: 'px-2.5 py-1.5 text-xs gap-1.5', md: 'px-3.5 py-2 text-sm gap-2', lg: 'px-5 py-2.5 text-sm gap-2' }

export default function Button({ as: Comp = 'button', variant = 'primary', size = 'md', icon: Icon, className = '', children, ...props }) {
  const extra = Comp === 'button' && !props.type ? { type: 'button' } : {}
  return (
    <Comp
      {...extra}
      {...props}
      className={`inline-flex items-center justify-center rounded-lg border font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {Icon && <Icon size={size === 'sm' ? 14 : 16} aria-hidden="true" />}
      {children}
    </Comp>
  )
}
