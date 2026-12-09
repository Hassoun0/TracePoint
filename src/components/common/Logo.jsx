export default function Logo({ size = 28, text = true, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="rgb(var(--primary))" />
        <circle cx="16" cy="16" r="8" stroke="white" strokeWidth="2" opacity=".9" />
        <circle cx="16" cy="16" r="3" fill="white" />
        <path d="M16 3v6M16 23v6M3 16h6M23 16h6" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </svg>
      {text && <span className="font-display text-[17px] font-semibold tracking-wide text-ink">TRACEPOINT</span>}
    </span>
  )
}
