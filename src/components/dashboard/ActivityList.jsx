import { activityMeta } from '../../utils/activityMeta.js'
import { formatDateTime } from '../../utils/format.js'

export default function ActivityList({ items }) {
  if (!items.length) return <p className="text-sm text-muted">No activity yet.</p>
  return (
    <ul className="space-y-3">
      {items.map((a) => {
        const m = activityMeta[a.type] || activityMeta.update
        const Icon = m.icon
        return (
          <li key={a.id} className="flex items-start gap-3">
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${m.color}`}><Icon size={15} /></span>
            <div className="min-w-0"><p className="text-sm">{a.description}</p><p className="text-xs text-muted">{formatDateTime(a.at)}</p></div>
          </li>
        )
      })}
    </ul>
  )
}
