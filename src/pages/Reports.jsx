import { useState } from 'react'
import { Plus, Eye, Download, Trash2, FileText } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import Button from '../components/common/Button.jsx'
import Modal from '../components/common/Modal.jsx'
import Field from '../components/common/Field.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import ConfirmDialog from '../components/common/ConfirmDialog.jsx'
import ReportPreview from '../components/common/ReportPreview.jsx'
import { StatusBadge } from '../components/common/Badge.jsx'
import { formatDate } from '../utils/format.js'

export default function Reports() {
  const app = useApp()
  const { reports, investigations, evidence } = app
  const [genOpen, setGenOpen] = useState(false); const [invId, setInvId] = useState(''); const [title, setTitle] = useState(''); const [err, setErr] = useState({})
  const [previewId, setPreviewId] = useState(null); const [deleting, setDeleting] = useState(null)
  const invName = (id) => investigations.find((i) => i.id === id)?.name || 'Deleted investigation'
  const preview = reports.find((r) => r.id === previewId)

  const openGen = () => { setInvId(investigations[0]?.id || ''); setTitle(''); setErr({}); setGenOpen(true) }
  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!invId) er.inv = 'Select an investigation.'
    if (title.trim().length < 3) er.title = 'Title needs at least 3 characters.'
    setErr(er)
    if (Object.keys(er).length) return
    const r = app.addReport({ investigationId: invId, title: title.trim() }); setGenOpen(false); setPreviewId(r.id)
  }
  const exportPdf = async (r) => { try { const { exportReportPdf } = await import('../utils/pdf.js'); exportReportPdf(r, app); app.toast('PDF exported') } catch { app.toast('PDF export failed', 'error') } }
  const count = (r) => evidence.filter((e) => e.investigationId === r.investigationId).length

  return (
    <div>
      <PageHeader title="Reports" description="Generate, preview and export investigation reports." actions={<Button icon={Plus} onClick={openGen} disabled={!investigations.length}>Generate report</Button>} />
      {reports.length === 0 ? <EmptyState icon={FileText} title="No reports yet" message="Generate a report from any investigation." action={<Button icon={Plus} onClick={openGen} disabled={!investigations.length}>Generate report</Button>} /> : (
        <>
          <div className="panel hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line text-xs text-muted"><tr>{['ID', 'Title', 'Investigation', 'Created', 'Evidence', 'Status', ''].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
              <tbody className="divide-y divide-line">{reports.map((r) => (
                <tr key={r.id} className="hover:bg-line/20">
                  <td className="px-4 py-3 text-muted">{r.id}</td><td className="px-4 py-3 font-medium">{r.title}</td>
                  <td className="max-w-[200px] truncate px-4 py-3 text-muted">{invName(r.investigationId)}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-muted">{formatDate(r.createdAt)}</td><td className="px-4 py-3">{count(r)}</td>
                  <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                  <td className="px-4 py-3"><div className="flex gap-1"><Button size="sm" variant="ghost" icon={Eye} aria-label="Preview report" onClick={() => setPreviewId(r.id)} /><Button size="sm" variant="ghost" icon={Download} aria-label="Export PDF" onClick={() => exportPdf(r)} /><Button size="sm" variant="ghost" icon={Trash2} aria-label="Delete report" onClick={() => setDeleting(r)} /></div></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
          <div className="space-y-3 md:hidden">{reports.map((r) => (
            <div key={r.id} className="panel p-4">
              <div className="flex items-start justify-between"><span className="text-xs text-muted">{r.id}</span><StatusBadge status={r.status} /></div>
              <p className="mt-1 text-sm font-medium">{r.title}</p><p className="truncate text-xs text-muted">{invName(r.investigationId)}</p>
              <p className="text-xs text-muted">{formatDate(r.createdAt)} · {count(r)} evidence items</p>
              <div className="mt-3 flex gap-2"><Button size="sm" variant="secondary" icon={Eye} onClick={() => setPreviewId(r.id)}>Preview</Button><Button size="sm" variant="secondary" icon={Download} onClick={() => exportPdf(r)}>PDF</Button><Button size="sm" variant="danger" icon={Trash2} aria-label="Delete report" onClick={() => setDeleting(r)} /></div>
            </div>
          ))}</div>
        </>
      )}

      <Modal open={genOpen} onClose={() => setGenOpen(false)} title="Generate report" footer={<><Button variant="secondary" onClick={() => setGenOpen(false)}>Cancel</Button><Button type="submit" form="rep-form">Generate report</Button></>}>
        <form id="rep-form" onSubmit={submit} className="space-y-4" noValidate>
          <Field label="Investigation" as="select" value={invId} onChange={(e) => setInvId(e.target.value)} error={err.inv}>{investigations.map((i) => <option key={i.id} value={i.id}>{i.id} · {i.name}</option>)}</Field>
          <Field label="Report title" value={title} onChange={(e) => setTitle(e.target.value)} error={err.title} />
        </form>
      </Modal>
      <Modal open={!!preview} onClose={() => setPreviewId(null)} size="lg" title="Report preview"
        footer={preview && <><Button variant="secondary" onClick={() => setPreviewId(null)}>Close</Button>{preview.status === 'Draft' && <Button variant="secondary" onClick={() => { app.updateReport(preview.id, { status: 'Final' }); app.toast('Report marked as final') }}>Mark as final</Button>}<Button icon={Download} onClick={() => exportPdf(preview)}>Export PDF</Button></>}>
        {preview && <ReportPreview report={preview} />}
      </Modal>
      <ConfirmDialog open={!!deleting} title="Delete report?" message={deleting && `"${deleting.title}" will be permanently removed.`} onCancel={() => setDeleting(null)} onConfirm={() => { app.deleteReport(deleting.id); setDeleting(null) }} />
    </div>
  )
}
