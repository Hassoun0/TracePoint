const tones = {
  blue: 'bg-primary/15 text-primary border-primary/30',
  cyan: 'bg-accent/15 text-accent border-accent/30',
  green: 'bg-success/15 text-success border-success/30',
  amber: 'bg-warning/15 text-warning border-warning/30',
  red: 'bg-danger/15 text-danger border-danger/30',
  gray: 'bg-line/50 text-muted border-line',
}
export default function Badge({ tone = 'gray', dot, children }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  )
}
const statusTone = { Active: 'green', Completed: 'blue', Archived: 'gray', Draft: 'amber', Final: 'green' }
export const StatusBadge = ({ status }) => <Badge tone={statusTone[status] || 'gray'} dot>{status}</Badge>
const confTone = { High: 'green', Medium: 'amber', Low: 'red' }
export const ConfidenceBadge = ({ level }) => <Badge tone={confTone[level] || 'gray'} dot>{level}</Badge>
