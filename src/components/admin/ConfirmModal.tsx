import { AlertTriangle } from 'lucide-react'
import type { ReactNode } from 'react'

interface Props {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: ReactNode
  confirmLabel?: string
  destructive?: boolean
  busy?: boolean
}

export default function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  destructive,
  busy,
}: Props) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center px-5">
      <div className="absolute inset-0 bg-ink-950/70 backdrop-blur" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-2xl border border-bone-100/10 bg-ink-900 p-6 shadow-lift">
        <div className="flex items-start gap-3">
          <div
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${
              destructive
                ? 'bg-ember-500/15 text-ember-400'
                : 'bg-volt-300/15 text-volt-300'
            }`}
          >
            <AlertTriangle size={18} />
          </div>
          <div>
            <h3 className="text-base font-bold text-bone-50">{title}</h3>
            <div className="mt-1.5 text-[13px] leading-relaxed text-bone-300/80">{message}</div>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-end gap-2">
          <button onClick={onClose} className="btn-ghost">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={busy}
            className={
              destructive
                ? 'inline-flex items-center justify-center gap-2 rounded-full bg-ember-500 px-5 py-2.5 text-[13px] font-semibold text-bone-50 transition hover:bg-ember-400 disabled:opacity-60'
                : 'btn-primary'
            }
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
