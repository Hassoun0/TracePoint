import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

export default function ActivityChart({ activities }) {
  // Weekly counts for the last 8 weeks, derived from the activity log.
  const now = new Date('2026-12-09T23:59:59Z').getTime()
  const week = 7 * 864e5
  const data = Array.from({ length: 8 }, (_, i) => {
    const end = now - (7 - i) * week + week
    const start = end - week
    const label = new Date(end - 1).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })
    return { label, actions: activities.filter((a) => { const t = new Date(a.at).getTime(); return t > start && t <= end }).length }
  })
  const c = (v) => `rgb(var(${v}))`
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={c('--primary')} stopOpacity={0.35} /><stop offset="100%" stopColor={c('--primary')} stopOpacity={0} /></linearGradient></defs>
          <CartesianGrid stroke={c('--line')} vertical={false} />
          <XAxis dataKey="label" stroke={c('--muted')} fontSize={12} tickLine={false} axisLine={false} />
          <YAxis allowDecimals={false} stroke={c('--muted')} fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip contentStyle={{ background: c('--card'), border: `1px solid ${c('--line')}`, borderRadius: 8, color: c('--ink') }} labelStyle={{ color: c('--muted') }} />
          <Area type="monotone" dataKey="actions" name="Actions" stroke={c('--primary')} strokeWidth={2} fill="url(#g)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
