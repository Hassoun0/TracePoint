import { useState, useMemo, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Plus, Search, Pencil, Trash2, Eye, FolderSearch, Crosshair, Archive } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import Button from '../components/common/Button.jsx'
import Field from '../components/common/Field.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import ConfirmDialog from '../components/common/ConfirmDialog.jsx'
import { StatusBadge } from '../components/common/Badge.jsx'
import InvestigationForm from '../components/investigations/InvestigationForm.jsx'
import { INVESTIGATION_TYPES, STATUSES } from '../data/mockData.js'
import { formatDate } from '../utils/format.js'

export default function Investigations() {
  const { investigations, targets, evidence, addInvestigation, updateInvestigation, deleteInvestigation } = useApp()
  const location = useLocation(); const navigate = useNavigate()
  const [q, setQ] = useState(''); const [status, setStatus] = useState('All'); const [type, setType] = useState('All'); const [sort, setSort] = useState('newest')
  const [formOpen, setFormOpen] = useState(false); const [editing, setEditing] = useState(null); const [deleting, setDeleting] = useState(null)

  useEffect(() => { if (location.state?.openNew) { setEditing(null); setFormOpen(true); navigate('/investigations', { replace: true, state: null }) } }, [location.state, navigate])

  const list = useMemo(() => investigations
    .filter((i) => i.name.toLowerCase().includes(q.toLowerCase()) && (status === 'All' || i.status === status) && (type === 'All' || i.type === type))
    .sort((a, b) => (sort === 'newest' ? 1 : -1) * (new Date(b.createdAt) - new Date(a.createdAt))), [investigations, q, status, type, sort])

  const openNew = () => { setEditing(null); setFormOpen(true) }
  const submit = (data) => { editing ? updateInvestigation(editing.id, data) : addInvestigation(data); setFormOpen(false) }

  return (
    <div>
      <PageHeader title="Investigations" description="Manage every case in one place." actions={<Button icon={Plus} onClick={openNew}>New investigation</Button>} />
      <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative sm:col-span-2 lg:col-span-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input className="input pl-9" placeholder="Search by name" aria-label="Search investigations" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select className="input" aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}><option value="All">All statuses</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
        <select className="input" aria-label="Filter by type" value={type} onChange={(e) => setType(e.target.value)}><option value="All">All types</option>{INVESTIGATION_TYPES.map((s) => <option key={s}>{s}</option>)}</select>
        <select className="input" aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select>
      </div>

      {list.length === 0 ? (
        <EmptyState icon={FolderSearch} title={investigations.length ? 'No investigations match your filters' : 'No investigations yet'} message={investigations.length ? 'Clear the search or change a filter.' : 'Create your first investigation to start collecting evidence.'}
          action={<Button icon={Plus} onClick={openNew}>New investigation</Button>} />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {list.map((i) => (
            <article key={i.id} className="panel flex flex-col p-5 transition-colors hover:border-primary/50">
              <div className="flex items-start justify-between gap-3"><span className="text-xs text-muted">{i.id} · {i.type}</span><StatusBadge status={i.status} /></div>
              <h2 className="mt-2 font-display text-base font-semibold"><Link to={`/investigations/${i.id}`} className="hover:text-primary">{i.name}</Link></h2>
              <p className="mt-1 line-clamp-3 flex-1 text-sm text-muted">{i.description}</p>
              <div className="mt-4 flex items-center gap-4 text-xs text-muted">
                <span className="flex items-center gap-1"><Crosshair size={13} />{targets.filter((t) => t.investigationId === i.id).length} targets</span>
                <span className="flex items-center gap-1"><Archive size={13} />{evidence.filter((e) => e.investigationId === i.id).length} evidence</span>
                <span className="ml-auto">{formatDate(i.createdAt)}</span>
              </div>
              <div className="mt-4 flex gap-2 border-t border-line pt-4">
                <Button as={Link} to={`/investigations/${i.id}`} size="sm" icon={Eye} className="flex-1">View</Button>
                <Button size="sm" variant="secondary" icon={Pencil} aria-label={`Edit ${i.name}`} onClick={() => { setEditing(i); setFormOpen(true) }} />
                <Button size="sm" variant="danger" icon={Trash2} aria-label={`Delete ${i.name}`} onClick={() => setDeleting(i)} />
              </div>
            </article>
          ))}
        </div>
      )}
      <InvestigationForm open={formOpen} initial={editing} onClose={() => setFormOpen(false)} onSubmit={submit} />
      <ConfirmDialog open={!!deleting} title="Delete investigation?" message={deleting && `"${deleting.name}" and all of its targets, evidence, reports and activity will be permanently removed.`}
        onCancel={() => setDeleting(null)} onConfirm={() => { deleteInvestigation(deleting.id); setDeleting(null) }} />
    </div>
  )
}
