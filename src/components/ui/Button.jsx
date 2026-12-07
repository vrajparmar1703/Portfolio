const styles = {
  primary: 'bg-accent text-slate-950 hover:bg-sky-300',
  secondary: 'border border-line bg-surface text-ink hover:border-accent hover:text-accent',
  ghost: 'text-accent hover:bg-tint',
}
const base = 'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors'

/* Renders nothing when href is empty. */
export default function Button({ href, variant = 'primary', children, className = '', external, ...rest }) {
  const cls = `${base} ${styles[variant]} ${className}`
  if (href === '') return null
  if (href) {
    return (
      <a className={cls} href={href} {...(external && { target: '_blank', rel: 'noopener noreferrer' })} {...rest}>
        {children}
      </a>
    )
  }
  return <button type="button" className={cls} {...rest}>{children}</button>
}
