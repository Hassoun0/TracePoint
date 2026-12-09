import { FolderPlus, Crosshair, ScanSearch, Archive, Pencil, FileText } from 'lucide-react'
export const activityMeta = {
  created: { label: 'Investigation created', icon: FolderPlus, color: 'text-primary bg-primary/15' },
  target: { label: 'Target added', icon: Crosshair, color: 'text-accent bg-accent/15' },
  analysis: { label: 'Analysis performed', icon: ScanSearch, color: 'text-warning bg-warning/15' },
  evidence: { label: 'Evidence collected', icon: Archive, color: 'text-success bg-success/15' },
  update: { label: 'Evidence updated', icon: Pencil, color: 'text-muted bg-line/60' },
  report: { label: 'Report generated', icon: FileText, color: 'text-primary bg-primary/15' },
}
