import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { History } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import { activityMeta } from '../utils/activityMeta.js'
import { formatDateTime } from '../utils/format.js'

export default function Timeline() {
  const { activities, investigations } = useApp()
  const [inv, setInv] = useState('All'); const [type, setType] = useState('All')
  const list = useMemo(() => activities.filter((a) => (inv === 'All' || a.investigationId === inv) && (type === 'All' || a.type === type)).sort((a, b) => new Date(b.at) - new Date(a.at)), [activities, inv, type])
  const name = (id) => investigations.find((i) => i.id === id)?.name || 'Unknown'
  return (
    <div>
      <PageHeader title="Timeline" description="Every investigation action in chronological order, newest first." />
      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:max-w-xl">
        <select className="input" aria-label="Filter by investigation" value={inv} onChange={(e) => setInv(e.target.value)}><option value="All">All investigations</option>{investigations.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}</select>
        <select className="input" aria-label="Filter by activity type" value={type} onChange={(e) => setType(e.target.value)}><option value="All">All activity types</option>{Object.entries(activityMeta).map(([k, m]) => <option key={k} value={k}>{m.label}</option>)}</select>
      </div>
      {list.length === 0 ? <EmptyState icon={History} title="No activity found" message="Change the filters or start working on an investigation." /> : (
        <ol className="relative ml-4 border-l border-line">
          {list.map((a) => {
            const m = activityMeta[a.type] || activityMeta.update; const Icon = m.icon
            return (
              <li key={a.id} className="mb-5 ml-6">
                <span className={`absolute -left-4 grid h-8 w-8 place-items-center rounded-full ring-4 ring-bg ${m.color}`}><Icon size={15} /></span>
                <div className="panel p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2"><span className="text-xs font-medium text-accent">{m.label}</span><time className="text-xs text-muted">{formatDateTime(a.at)}</time></div>
                  <p className="mt-1 text-sm">{a.description}</p>
                  <Link to={`/investigations/${a.investigationId}`} className="mt-1 inline-block text-xs text-muted hover:text-primary">{name(a.investigationId)}</Link>
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}
