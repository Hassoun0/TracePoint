import { jsPDF } from 'jspdf'
import { formatDate, formatDateTime } from './format.js'
import { buildReportData } from './report.js'

export function exportReportPdf(report, state) {
  const { investigation, targets, evidence, relationships, timeline } = buildReportData(report, state)
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  const W = doc.internal.pageSize.getWidth()
  const H = doc.internal.pageSize.getHeight()
  const M = 48
  let y = 0
  const ensure = (h) => { if (y + h > H - 50) { doc.addPage(); y = M } }
  const heading = (t) => { ensure(40); y += 10; doc.setFont('helvetica', 'bold'); doc.setFontSize(13); doc.setTextColor(30, 64, 175); doc.text(t, M, y); y += 8; doc.setDrawColor(200, 210, 225); doc.line(M, y, W - M, y); y += 16 }
  const para = (t, opts = {}) => {
    doc.setFont('helvetica', opts.bold ? 'bold' : 'normal'); doc.setFontSize(opts.size || 10); doc.setTextColor(40, 50, 65)
    doc.splitTextToSize(String(t), W - M * 2 - (opts.indent || 0)).forEach((line) => { ensure(14); doc.text(line, M + (opts.indent || 0), y); y += 14 })
  }
  doc.setFillColor(13, 20, 34); doc.rect(0, 0, W, 80, 'F')
  doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(20); doc.text('TRACEPOINT', M, 40)
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor(148, 163, 184); doc.text('Digital Intelligence & OSINT Investigation Platform', M, 58)
  y = 112
  doc.setFont('helvetica', 'bold'); doc.setFontSize(18); doc.setTextColor(15, 23, 42)
  doc.splitTextToSize(report.title, W - M * 2).forEach((l) => { doc.text(l, M, y); y += 22 })
  para(`${report.id}  |  Status: ${report.status}  |  Generated ${formatDate(report.createdAt)}`)
  para('Demonstration report. All data is fictional and was produced by simulated analysis.', { size: 9 })

  heading('1. Investigation overview')
  if (investigation) {
    para(`${investigation.name} (${investigation.id})`, { bold: true })
    para(investigation.description)
    para(`Type: ${investigation.type}   Status: ${investigation.status}   Created: ${formatDate(investigation.createdAt)}`)
  } else para('Investigation no longer exists.')

  heading('2. Targets')
  if (!targets.length) para('No targets recorded.')
  targets.forEach((t) => para(`• [${t.type}] ${t.value} (${t.analyzed ? 'analyzed' : 'not analyzed'})`))

  heading('3. Collected evidence')
  if (!evidence.length) para('No evidence collected.')
  evidence.forEach((e) => { para(`${e.id}  ${e.title}`, { bold: true }); para(`${e.type} | ${e.source} | Confidence: ${e.confidence} | ${formatDate(e.collectedAt)}`, { indent: 10, size: 9 }); if (e.notes) para(e.notes, { indent: 10, size: 9 }); y += 4 })

  heading('4. Relationship summary')
  if (!relationships.length) para('No relationships mapped for this investigation.')
  relationships.forEach((r) => para(`• ${r}`))

  heading('5. Investigation timeline')
  if (!timeline.length) para('No activity recorded.')
  timeline.forEach((a) => para(`${formatDateTime(a.at)}  -  ${a.description}`))

  heading('6. Conclusion')
  para(report.conclusion || 'No conclusion recorded.')

  const pages = doc.getNumberOfPages()
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i); doc.setFontSize(8); doc.setTextColor(120, 130, 145)
    doc.text(`TRACEPOINT demo report  -  fictional data  -  page ${i} of ${pages}`, M, H - 28)
  }
  doc.save(`${report.id}-${report.title.replace(/\W+/g, '-').toLowerCase()}.pdf`)
}
