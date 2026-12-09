export function buildReportData(report, state) {
  const investigation = state.investigations.find((i) => i.id === report.investigationId)
  const targets = state.targets.filter((t) => t.investigationId === report.investigationId)
  const evidence = state.evidence.filter((e) => e.investigationId === report.investigationId)
  const nodes = state.graph.nodes.filter((n) => n.investigationId === report.investigationId)
  const ids = new Set(nodes.map((n) => n.id))
  const edges = state.graph.edges.filter((e) => ids.has(e.source) && ids.has(e.target))
  const label = (id) => nodes.find((n) => n.id === id)?.label || id
  const relationships = edges.map((e) => `${label(e.source)} → ${label(e.target)} (${e.label})`)
  const timeline = state.activities
    .filter((a) => a.investigationId === report.investigationId)
    .sort((a, b) => new Date(a.at) - new Date(b.at))
  return { investigation, targets, evidence, relationships, timeline }
}
