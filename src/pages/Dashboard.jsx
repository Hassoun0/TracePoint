import { Link, useNavigate } from 'react-router-dom'
import { FolderSearch, Activity, Archive, FileText, Plus, Eye, ArrowRight } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import StatCard from '../components/common/StatCard.jsx'
import Button from '../components/common/Button.jsx'
import { StatusBadge } from '../components/common/Badge.jsx'
import ActivityList from '../components/dashboard/ActivityList.jsx'
import ActivityChart from '../components/dashboard/ActivityChart.jsx'
import { formatDate } from '../utils/format.js'

export default function Dashboard() {
  const { user, investigations, evidence, reports, activities } = useApp()
  const navigate = useNavigate()
  const recent = [...investigations].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5)
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold">Welcome back, {user.name.split(' ')[0]}</h1>
        <p className="mt-1 text-sm text-muted">Here is where your investigations stand today.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FolderSearch} label="Total investigations" value={investigations.length} />
        <StatCard icon={Activity} label="Active investigations" value={investigations.filter((i) => i.status === 'Active').length} tone="text-success" />
        <StatCard icon={Archive} label="Evidence collected" value={evidence.length} tone="text-accent" />
        <StatCard icon={FileText} label="Reports generated" value={reports.length} tone="text-warning" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="panel p-5 lg:col-span-2">
          <h2 className="font-display text-base font-semibold">Investigation activity</h2>
          <p className="mb-4 text-xs text-muted">Actions logged per week over the last 8 weeks</p>
          <ActivityChart activities={activities} />
        </section>
        <section className="panel p-5">
          <h2 className="mb-4 font-display text-base font-semibold">Quick actions</h2>
          <div className="space-y-2">
            <Button className="w-full justify-start" icon={Plus} onClick={() => navigate('/investigations', { state: { openNew: true } })}>New investigation</Button>
            <Button className="w-full justify-start" variant="secondary" icon={Archive} onClick={() => navigate('/evidence', { state: { openNew: true } })}>Add evidence</Button>
            <Button className="w-full justify-start" variant="secondary" icon={FileText} onClick={() => navigate('/reports')}>View reports</Button>
          </div>
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="panel p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between"><h2 className="font-display text-base font-semibold">Recent investigations</h2><Link to="/investigations" className="flex items-center gap-1 text-sm text-primary hover:underline">All <ArrowRight size={14} /></Link></div>
          {recent.length === 0 ? <p className="text-sm text-muted">No investigations yet. Create one to get started.</p> : (
            <ul className="divide-y divide-line">
              {recent.map((i) => (
                <li key={i.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div className="min-w-0"><p className="truncate text-sm font-medium">{i.name}</p><p className="text-xs text-muted">{i.type} · Created {formatDate(i.createdAt)}</p></div>
                  <div className="flex items-center gap-3"><StatusBadge status={i.status} /><Button as={Link} to={`/investigations/${i.id}`} size="sm" variant="secondary" icon={Eye}>View details</Button></div>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="panel p-5">
          <h2 className="mb-4 font-display text-base font-semibold">Recent activity</h2>
          <ActivityList items={activities.slice(0, 6)} />
        </section>
      </div>
      <p className="text-xs text-muted">All investigations, evidence and results shown are fictional demonstration data.</p>
    </div>
  )
}
