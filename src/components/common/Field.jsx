export default function Field({ label, error, hint, as: Comp = 'input', id, className = '', children, ...props }) {
  const fid = id || `f-${(label || '').toLowerCase().replace(/\W+/g, '-')}`
  return (
    <div className={className}>
      {label && <label htmlFor={fid} className="mb-1.5 block text-sm font-medium text-ink">{label}</label>}
      <Comp id={fid} className={`input ${error ? '!border-danger' : ''}`} aria-invalid={!!error} {...props}>
        {children}
      </Comp>
      {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
      {error && <p className="mt-1 text-xs text-danger" role="alert">{error}</p>}
    </div>
  )
}
