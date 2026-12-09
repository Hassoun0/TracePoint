export default function StatCard({ icon: Icon, label, value, tone = 'text-primary' }) {
  return (
    <div className="panel flex items-center gap-4 p-4">
      <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-line/50 ${tone}`}><Icon size={20} /></div>
      <div className="min-w-0">
        <div className="font-display text-2xl font-semibold leading-none">{value}</div>
        <div className="mt-1 truncate text-sm text-muted">{label}</div>
      </div>
    </div>
  )
}
