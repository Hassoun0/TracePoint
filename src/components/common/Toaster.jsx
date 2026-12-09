import { CheckCircle2, AlertCircle, Info } from 'lucide-react'
import { useApp } from '../../context/AppContext.jsx'

const icons = { success: CheckCircle2, error: AlertCircle, info: Info }
const colors = { success: 'text-success', error: 'text-danger', info: 'text-accent' }

export default function Toaster() {
  const { toasts } = useApp()
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2" aria-live="polite">
      {toasts.map((t) => {
        const Icon = icons[t.type] || Info
        return (
          <div key={t.id} className="pointer-events-auto flex items-start gap-2.5 rounded-lg border border-line bg-card px-4 py-3 text-sm shadow-xl">
            <Icon size={18} className={`mt-0.5 shrink-0 ${colors[t.type]}`} />
            <span>{t.message}</span>
          </div>
        )
      })}
    </div>
  )
}
