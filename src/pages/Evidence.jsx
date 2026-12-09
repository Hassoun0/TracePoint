import { useState, useMemo, useEffect } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { Plus, Search, Eye, Trash2, Archive } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import Button from '../components/common/Button.jsx'
import Badge, { ConfidenceBadge } from '../components/common/Badge.jsx'
import Modal from '../components/common/Modal.jsx'
import Field from '../components/common/Field.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import ConfirmDialog from '../components/common/ConfirmDialog.jsx'
import EvidenceForm from '../components/evidence/EvidenceForm.jsx'
import { EVIDENCE_TYPES } from '../data/mockData.js'
import { formatDate } from '../utils/format.js'

export default function Evidence() {
  const { evidence, investigations, addEvidence, updateEvidence, deleteEvidence } = useApp()
  const location = useLocation(); const navigate = useNavigate()
  const [q, setQ] = useState(''); const [type, setType] = useState('All'); const [inv, setInv] = useState('All')
  const [formOpen, setFormOpen] = useState(false); const [viewing, setViewing] = useState(null); const [notes, setNotes] = useState(''); const [deleting, setDeleting] = useState(null)
  useEffect(() => { if (location.state?.openNew) { setFormOpen(true); navigate('/evidence', { replace: true, state: null }) } }, [location.state, navigate])

  const invName = (id) => investigations.find((i) => i.id === id)?.name || 'Unknown'
  const list = useMemo(() => evidence.filter((e) => {
    const s = q.toLowerCase()
    return (!s || e.title.toLowerCase().includes(s) || e.id.toLowerCase().includes(s) || e.source.toLowerCase().includes(s) || e.notes.toLowerCase().includes(s))
      && (type === 'All' || e.type === type) && (inv === 'All' || e.investigationId === inv)
  }).sort((a, b) => new Date(b.collectedAt) - new Date(a.collectedAt)), [evidence, q, type, inv])

  const open = (e) => { setViewing(e); setNotes(e.notes) }
  const current = viewing && evidence.find((e) => e.id === viewing.id)

  return (
    <div>
      <PageHeader title="Evidence Library" description="Every item collected across your investigations." actions={<Button icon={Plus} onClick={() => setFormOpen(true)} disabled={!investigations.length}>Add evidence</Button>} />
      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <div className="relative"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" /><input className="input pl-9" placeholder="Search evidence" aria-label="Search evidence" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <select className="input" aria-label="Filter by type" value={type} onChange={(e) => setType(e.target.value)}><option value="All">All types</option>{EVIDENCE_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
        <select className="input" aria-label="Filter by investigation" value={inv} onChange={(e) => setInv(e.target.value)}><option value="All">All investigations</option>{investigations.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}</select>
      </div>

      {list.length === 0 ? <EmptyState icon={Archive} title={evidence.length ? 'No evidence matches your filters' : 'No evidence yet'} message={evidence.length ? 'Clear the search or change a filter.' : 'Add evidence manually or save findings from an analysis.'} /> : (
        <>
          <div className="panel hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line text-xs text-muted"><tr>{['ID', 'Title', 'Type', 'Source', 'Investigation', 'Collected', 'Confidence', ''].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-line">
                {list.map((e) => (
                  <tr key={e.id} className="hover:bg-line/20">
                    <td className="px-4 py-3 text-muted">{e.id}</td>
                    <td className="max-w-[240px] px-4 py-3 font-medium"><button className="text-left hover:text-primary" onClick={() => open(e)}>{e.title}</button></td>
                    <td className="px-4 py-3"><Badge tone="blue">{e.type}</Badge></td>
                    <td className="px-4 py-3 text-muted">{e.source}</td>
                    <td className="max-w-[180px] truncate px-4 py-3"><Link className="text-muted hover:text-primary" to={`/investigations/${e.investigationId}`}>{invName(e.investigationId)}</Link></td>
                    <td className="whitespace-nowrap px-4 py-3 text-muted">{formatDate(e.collectedAt)}</td>
                    <td className="px-4 py-3"><ConfidenceBadge level={e.confidence} /></td>
                    <td className="px-4 py-3"><div className="flex gap-1"><Button size="sm" variant="ghost" icon={Eye} aria-label="View details" onClick={() => open(e)} /><Button size="sm" variant="ghost" icon={Trash2} aria-label="Delete evidence" onClick={() => setDeleting(e)} /></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 md:hidden">
            {list.map((e) => (
              <div key={e.id} className="panel p-4">
                <div className="flex items-start justify-between gap-2"><span className="text-xs text-muted">{e.id}</span><ConfidenceBadge level={e.confidence} /></div>
                <button className="mt-1 text-left text-sm font-medium" onClick={() => open(e)}>{e.title}</button>
                <p className="mt-1 text-xs text-muted">{e.type} · {e.source} · {formatDate(e.collectedAt)}</p>
                <p className="mt-1 truncate text-xs text-muted">{invName(e.investigationId)}</p>
                <div className="mt-3 flex gap-2"><Button size="sm" variant="secondary" icon={Eye} onClick={() => open(e)}>Details</Button><Button size="sm" variant="danger" icon={Trash2} onClick={() => setDeleting(e)}>Delete</Button></div>
              </div>
            ))}
          </div>
        </>
      )}
      <p className="mt-4 text-xs text-muted">Showing {list.length} of {evidence.length} items. Sample entries are fictional.</p>

      <EvidenceForm open={formOpen} investigations={investigations} onClose={() => setFormOpen(false)} onSubmit={(d) => { addEvidence(d); setFormOpen(false) }} />
      <Modal open={!!current} onClose={() => setViewing(null)} title={current ? `${current.id} · ${current.title}` : ''}
        footer={current && <><Button variant="secondary" onClick={() => setViewing(null)}>Close</Button><Button disabled={notes === current.notes} onClick={() => updateEvidence(current.id, { notes })}>Save notes</Button></>}>
        {current && (
          <div className="space-y-4">
            <dl className="grid grid-cols-2 gap-3 text-sm">
              {[['Type', current.type], ['Source', current.source], ['Investigation', invName(current.investigationId)], ['Collected', formatDate(current.collectedAt)]].map(([k, v]) => <div key={k}><dt className="text-xs text-muted">{k}</dt><dd>{v}</dd></div>)}
              <div><dt className="text-xs text-muted">Confidence</dt><dd><ConfidenceBadge level={current.confidence} /></dd></div>
            </dl>
            <Field label="Notes" as="textarea" rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} />
          </div>
        )}
      </Modal>
      <ConfirmDialog open={!!deleting} title="Delete evidence?" message={deleting && `"${deleting.title}" will be permanently removed.`} onCancel={() => setDeleting(null)} onConfirm={() => { deleteEvidence(deleting.id); setDeleting(null) }} />
    </div>
  )
}
