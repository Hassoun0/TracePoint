import { useApp } from '../../context/AppContext.jsx'
import Logo from './Logo.jsx'
import { buildReportData } from '../../utils/report.js'
import { formatDate, formatDateTime } from '../../utils/format.js'

const H = ({ children }) => <h3 className="mb-2 mt-6 border-b border-line pb-1 font-display text-sm font-semibold text-primary">{children}</h3>

export default function ReportPreview({ report }) {
  const state = useApp()
  const { investigation, targets, evidence, relationships, timeline } = buildReportData(report, state)
  return (
    <article className="text-sm">
      <div className="flex items-center justify-between rounded-lg bg-sidebar p-4"><Logo /><span className="text-xs text-muted">{report.id}</span></div>
      <h2 className="mt-5 font-display text-xl font-semibold">{report.title}</h2>
      <p className="text-xs text-muted">{report.status} · Generated {formatDate(report.createdAt)} · Fictional demonstration data</p>
      <H>1. Investigation overview</H>
      {investigation ? <><p className="font-medium">{investigation.name} ({investigation.id})</p><p className="text-muted">{investigation.description}</p><p className="mt-1 text-xs text-muted">{investigation.type} · {investigation.status} · Created {formatDate(investigation.createdAt)}</p></> : <p className="text-muted">Investigation no longer exists.</p>}
      <H>2. Targets</H>
      {targets.length ? <ul className="list-disc space-y-1 pl-5">{targets.map((t) => <li key={t.id}><span className="text-muted">{t.type}:</span> {t.value}</li>)}</ul> : <p className="text-muted">No targets recorded.</p>}
      <H>3. Collected evidence</H>
      {evidence.length ? <ul className="space-y-2">{evidence.map((e) => <li key={e.id}><span className="font-medium">{e.id} · {e.title}</span><span className="block text-xs text-muted">{e.type} · {e.source} · {e.confidence} confidence{e.notes ? ` · ${e.notes}` : ''}</span></li>)}</ul> : <p className="text-muted">No evidence collected.</p>}
      <H>4. Relationship summary</H>
      {relationships.length ? <ul className="list-disc space-y-1 pl-5">{relationships.map((r) => <li key={r} className="break-all">{r}</li>)}</ul> : <p className="text-muted">No relationships mapped for this investigation.</p>}
      <H>5. Investigation timeline</H>
      {timeline.length ? <ul className="space-y-1">{timeline.map((a) => <li key={a.id}><span className="text-xs text-muted">{formatDateTime(a.at)}</span> · {a.description}</li>)}</ul> : <p className="text-muted">No activity recorded.</p>}
      <H>6. Conclusion</H>
      <p className="text-muted">{report.conclusion}</p>
    </article>
  )
}
