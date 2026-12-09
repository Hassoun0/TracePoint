import { useMemo, useState, useEffect } from 'react'
import ReactFlow, { Background, Controls, MiniMap, Handle, Position, useNodesState, useEdgesState } from 'reactflow'
import 'reactflow/dist/style.css'
import { User, Mail, Globe, Link2, Share2, Monitor, X } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import PageHeader from '../components/common/PageHeader.jsx'
import Badge from '../components/common/Badge.jsx'

const typeStyle = {
  Username: { icon: User, color: '--primary' }, Email: { icon: Mail, color: '--accent' }, Domain: { icon: Globe, color: '--success' },
  Website: { icon: Monitor, color: '--warning' }, URL: { icon: Link2, color: '--warning' }, 'Social profile': { icon: Share2, color: '--danger' },
}

function EntityNode({ data, selected }) {
  const s = typeStyle[data.type] || typeStyle.Username; const Icon = s.icon
  return (
    <div className="flex w-[210px] items-center gap-2.5 rounded-lg border bg-card px-3 py-2.5 shadow-lg" style={{ borderColor: selected ? `rgb(var(${s.color}))` : 'rgb(var(--line))', boxShadow: selected ? `0 0 0 2px rgb(var(${s.color}) / .35)` : undefined }}>
      <Handle type="target" position={Position.Left} style={{ background: `rgb(var(${s.color}))`, border: 0 }} />
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md" style={{ background: `rgb(var(${s.color}) / .15)`, color: `rgb(var(${s.color}))` }}><Icon size={16} /></span>
      <span className="min-w-0"><span className="block truncate text-xs font-medium text-ink">{data.label}</span><span className="block text-[11px] text-muted">{data.type}</span></span>
      <Handle type="source" position={Position.Right} style={{ background: `rgb(var(${s.color}))`, border: 0 }} />
    </div>
  )
}
const nodeTypes = { entity: EntityNode }

export default function Relationships() {
  const { graph, investigations } = useApp()
  const [inv, setInv] = useState('All')
  const [selected, setSelected] = useState(null)

  const { baseNodes, baseEdges } = useMemo(() => {
    const ns = graph.nodes.filter((n) => inv === 'All' || n.investigationId === inv)
    const ids = new Set(ns.map((n) => n.id))
    return {
      baseNodes: ns.map((n) => ({ id: n.id, type: 'entity', position: { x: n.col * 290, y: n.row * 95 }, data: { label: n.label, type: n.type } })),
      baseEdges: graph.edges.filter((e) => ids.has(e.source) && ids.has(e.target)).map((e) => ({ ...e, label: e.label, type: 'smoothstep', animated: false, style: { stroke: 'rgb(var(--muted))', strokeWidth: 1.5 }, labelBgPadding: [6, 3], labelBgBorderRadius: 4, labelStyle: { fontSize: 10 } })),
    }
  }, [graph, inv])
  const [nodes, setNodes, onNodesChange] = useNodesState(baseNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(baseEdges)
  useEffect(() => { setNodes(baseNodes); setEdges(baseEdges); setSelected(null) }, [baseNodes, baseEdges, setNodes, setEdges])

  const node = selected && graph.nodes.find((n) => n.id === selected)
  const links = node ? graph.edges.filter((e) => e.source === node.id || e.target === node.id).map((e) => {
    const other = graph.nodes.find((n) => n.id === (e.source === node.id ? e.target : e.source))
    return { id: e.id, rel: e.label, dir: e.source === node.id ? 'to' : 'from', other }
  }) : []
  const invName = (id) => investigations.find((i) => i.id === id)?.name

  return (
    <div>
      <PageHeader title="Relationship Explorer" description="Drag nodes, scroll to zoom and select a node to inspect how it connects. Sample graph with fictional entities."
        actions={<select className="input !w-auto" aria-label="Filter by investigation" value={inv} onChange={(e) => setInv(e.target.value)}><option value="All">All investigations</option>{investigations.filter((i) => graph.nodes.some((n) => n.investigationId === i.id)).map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}</select>} />
      <div className="grid gap-4 lg:grid-cols-4">
        <div className="panel h-[60vh] min-h-[380px] overflow-hidden lg:col-span-3 lg:h-[68vh]">
          <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange}
            onNodeClick={(_, n) => setSelected(n.id)} onPaneClick={() => setSelected(null)} fitView fitViewOptions={{ padding: 0.2 }} minZoom={0.2} maxZoom={2} proOptions={{ hideAttribution: true }}>
            <Background color="rgb(31 48 71)" gap={20} />
            <Controls showInteractive={false} />
            <MiniMap pannable zoomable className="!hidden sm:!block" maskColor="rgb(8 13 24 / .6)" style={{ background: 'rgb(var(--card))' }} nodeColor={(n) => `rgb(var(${(typeStyle[n.data.type] || typeStyle.Username).color}))`} />
          </ReactFlow>
        </div>
        <aside className="panel p-4 lg:h-[68vh] lg:overflow-y-auto">
          {node ? (
            <div>
              <div className="flex items-start justify-between gap-2"><Badge tone="cyan">{node.type}</Badge><button className="text-muted hover:text-ink" aria-label="Clear selection" onClick={() => setSelected(null)}><X size={16} /></button></div>
              <h2 className="mt-3 break-all font-display text-base font-semibold">{node.label}</h2>
              <p className="mt-2 text-sm text-muted">{node.info}</p>
              <p className="mt-3 text-xs text-muted">Investigation: {invName(node.investigationId)}</p>
              <h3 className="mb-2 mt-5 text-sm font-semibold">Connections ({links.length})</h3>
              <ul className="space-y-2">{links.map((l) => (
                <li key={l.id} className="rounded-lg border border-line bg-bg p-2.5 text-xs"><span className="text-accent">{l.rel}</span> <span className="text-muted">{l.dir === 'to' ? '→' : '←'}</span><button className="mt-0.5 block break-all text-left text-sm hover:text-primary" onClick={() => setSelected(l.other.id)}>{l.other.label}</button></li>
              ))}</ul>
            </div>
          ) : (
            <div>
              <h2 className="font-display text-base font-semibold">Legend</h2>
              <ul className="mt-3 space-y-2">{Object.entries(typeStyle).map(([k, s]) => { const Icon = s.icon; return <li key={k} className="flex items-center gap-2.5 text-sm"><span className="grid h-7 w-7 place-items-center rounded-md" style={{ background: `rgb(var(${s.color}) / .15)`, color: `rgb(var(${s.color}))` }}><Icon size={14} /></span>{k}</li> })}</ul>
              <p className="mt-5 text-sm text-muted">Select a node to see its details and the relationships linked to it.</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
