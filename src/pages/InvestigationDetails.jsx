import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Plus, Pencil, Trash2, ScanSearch, Loader2, BookmarkPlus, CheckCircle2, FolderSearch } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import Button from '../components/common/Button.jsx'
import Field from '../components/common/Field.jsx'
import Modal from '../components/common/Modal.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import ConfirmDialog from '../components/common/ConfirmDialog.jsx'
import Badge, { StatusBadge, ConfidenceBadge } from '../components/common/Badge.jsx'
import InvestigationForm from '../components/investigations/InvestigationForm.jsx'
import ActivityList from '../components/dashboard/ActivityList.jsx'
import { TARGET_TYPES, STATUSES } from '../data/mockData.js'
import { generateFindings } from '../utils/analysis.js'
import { formatDate, validateTarget } from '../utils/format.js'

const steps = ['Resolving target…', 'Checking simulated public sources…', 'Correlating results…']

export default function InvestigationDetails() {
  const { id } = useParams(); const navigate = useNavigate()
  const app = useApp()
  const { investigations, targets, evidence, activities } = app
  const inv = investigations.find((i) => i.id === id)
  const [analyzing, setAnalyzing] = useState({}) // targetId -> step index
  const [targetOpen, setTargetOpen] = useState(false); const [tType, setTType] = useState('Username'); const [tVal, setTVal] = useState(''); const [tErr, setTErr] = useState('')
  const [editOpen, setEditOpen] = useState(false); const [delOpen, setDelOpen] = useState(false); const [delTarget, setDelTarget] = useState(null)

  if (!inv) return <EmptyState icon={FolderSearch} title="Investigation not found" message="It may have been deleted." action={<Button as={Link} to="/investigations">Back to investigations</Button>} />

  const myTargets = targets.filter((t) => t.investigationId === id)
  const myEvidence = evidence.filter((e) => e.investigationId === id)
  const myActivity = activities.filter((a) => a.investigationId === id).sort((a, b) => new Date(b.at) - new Date(a.at))

  const runAnalysis = (t) => {
    let i = 0
    setAnalyzing((s) => ({ ...s, [t.id]: 0 }))
    const timer = setInterval(() => {
      i += 1
      if (i >= steps.length) { clearInterval(timer); setAnalyzing((s) => { const n = { ...s }; delete n[t.id]; return n }); app.analyzeTarget(t.id) }
      else setAnalyzing((s) => ({ ...s, [t.id]: i }))
    }, 700)
  }
  const submitTarget = (e) => {
    e.preventDefault()
    const er = validateTarget(tType, tVal)
    setTErr(er)
    if (er) return
    app.addTarget(id, tType, tVal); setTargetOpen(false); setTVal('')
  }

  return (
    <div className="space-y-6">
      <Link to="/investigations" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink"><ArrowLeft size={15} />Investigations</Link>
      <div className="panel p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted"><span>{inv.id}</span><Badge tone="cyan">{inv.type}</Badge><StatusBadge status={inv.status} /></div>
            <h1 className="mt-2 font-display text-2xl font-semibold">{inv.name}</h1>
            <p className="mt-1 max-w-3xl text-sm text-muted">{inv.description}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <select className="input !w-auto" aria-label="Change status" value={inv.status} onChange={(e) => app.updateInvestigation(inv.id, { status: e.target.value })}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
            <Button variant="secondary" icon={Pencil} onClick={() => setEditOpen(true)}>Edit</Button>
            <Button variant="danger" icon={Trash2} onClick={() => setDelOpen(true)}>Delete</Button>
          </div>
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-4 sm:grid-cols-4">
          {[['Created', formatDate(inv.createdAt)], ['Targets', myTargets.length], ['Evidence items', myEvidence.length], ['Activities', myActivity.length]].map(([k, v]) => (
            <div key={k}><dt className="text-xs text-muted">{k}</dt><dd className="font-display text-lg font-semibold">{v}</dd></div>
          ))}
        </dl>
      </div>

      <section>
        <div className="mb-3 flex items-center justify-between"><h2 className="font-display text-lg font-semibold">Targets</h2><Button icon={Plus} onClick={() => { setTType('Username'); setTVal(''); setTErr(''); setTargetOpen(true) }}>Add target</Button></div>
        {myTargets.length === 0 ? <EmptyState title="No targets yet" message="Add a username, email, domain or URL to analyze." action={<Button icon={Plus} onClick={() => setTargetOpen(true)}>Add target</Button>} /> : (
          <div className="space-y-4">
            {myTargets.map((t) => {
              const busy = analyzing[t.id] !== undefined
              const findings = t.findings || (t.analyzed ? generateFindings(t) : null)
              return (
                <div key={t.id} className="panel p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0"><div className="flex items-center gap-2"><Badge tone="blue">{t.type}</Badge><span className="text-xs text-muted">Added {formatDate(t.addedAt)}</span></div><p className="mt-1.5 break-all text-sm font-medium">{t.value}</p></div>
                    <div className="flex gap-2">
                      <Button size="sm" variant={t.analyzed ? 'secondary' : 'primary'} icon={busy ? Loader2 : ScanSearch} disabled={busy} onClick={() => runAnalysis(t)}>{busy ? 'Analyzing' : t.analyzed ? 'Re-analyze' : 'Analyze'}</Button>
                      <Button size="sm" variant="ghost" icon={Trash2} aria-label={`Remove ${t.value}`} onClick={() => setDelTarget(t)} />
                    </div>
                  </div>
                  {busy && (
                    <div className="mt-4 rounded-lg border border-line bg-bg p-3" role="status">
                      <div className="h-1.5 overflow-hidden rounded bg-line"><div className="h-full bg-primary transition-all duration-500" style={{ width: `${((analyzing[t.id] + 1) / steps.length) * 100}%` }} /></div>
                      <p className="mt-2 text-xs text-muted">{steps[analyzing[t.id]]}</p>
                    </div>
                  )}
                  {!busy && findings && (
                    <div className="mt-4 space-y-2">
                      <p className="text-xs text-muted">Simulated findings (sample data, not a live search)</p>
                      {findings.map((f) => (
                        <div key={f.id} className="flex flex-col gap-2 rounded-lg border border-line bg-bg p-3 sm:flex-row sm:items-center sm:justify-between">
                          <div className="min-w-0"><p className="text-sm font-medium">{f.title}</p><p className="text-xs text-muted">{f.source} · {f.detail}</p><div className="mt-1.5 flex gap-2"><Badge tone="gray">{f.type}</Badge><ConfidenceBadge level={f.confidence} /></div></div>
                          {f.savedEvidenceId ? <span className="flex items-center gap-1.5 text-xs text-success"><CheckCircle2 size={15} />Saved as {f.savedEvidenceId}</span>
                            : <Button size="sm" variant="accent" icon={BookmarkPlus} onClick={() => app.saveFindingAsEvidence(t.id, f)}>Save as evidence</Button>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="panel p-5 lg:col-span-2">
          <div className="mb-3 flex items-center justify-between"><h2 className="font-display text-base font-semibold">Collected evidence</h2><Link to="/evidence" className="text-sm text-primary hover:underline">Open library</Link></div>
          {myEvidence.length === 0 ? <p className="text-sm text-muted">No evidence yet. Analyze a target and save findings.</p> : (
            <ul className="divide-y divide-line">{myEvidence.map((e) => (
              <li key={e.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5"><div className="min-w-0"><p className="truncate text-sm font-medium">{e.title}</p><p className="text-xs text-muted">{e.id} · {e.type} · {e.source}</p></div><ConfidenceBadge level={e.confidence} /></li>
            ))}</ul>
          )}
        </section>
        <section className="panel p-5"><h2 className="mb-3 font-display text-base font-semibold">Recent activities</h2><ActivityList items={myActivity.slice(0, 6)} /></section>
      </div>

      <Modal open={targetOpen} onClose={() => setTargetOpen(false)} title="Add target"
        footer={<><Button variant="secondary" onClick={() => setTargetOpen(false)}>Cancel</Button><Button type="submit" form="target-form">Add target</Button></>}>
        <form id="target-form" onSubmit={submitTarget} className="space-y-4" noValidate>
          <Field label="Target type" as="select" value={tType} onChange={(e) => { setTType(e.target.value); setTErr('') }}>{TARGET_TYPES.map((t) => <option key={t}>{t}</option>)}</Field>
          <Field label="Value" value={tVal} onChange={(e) => setTVal(e.target.value)} error={tErr} placeholder={{ Username: 'nightowl_x', Email: 'name@mail.example', Domain: 'site.example', URL: 'https://site.example/page' }[tType]} />
        </form>
      </Modal>
      <InvestigationForm open={editOpen} initial={inv} onClose={() => setEditOpen(false)} onSubmit={(d) => { app.updateInvestigation(inv.id, d); setEditOpen(false) }} />
      <ConfirmDialog open={delOpen} title="Delete investigation?" message="This permanently removes the investigation with its targets, evidence, reports and activity." onCancel={() => setDelOpen(false)} onConfirm={() => { app.deleteInvestigation(inv.id); navigate('/investigations') }} />
      <ConfirmDialog open={!!delTarget} title="Remove target?" confirmLabel="Remove" message={delTarget && `Remove ${delTarget.value} from this investigation? Saved evidence is kept.`} onCancel={() => setDelTarget(null)} onConfirm={() => { app.deleteTarget(delTarget.id); setDelTarget(null) }} />
    </div>
  )
}
