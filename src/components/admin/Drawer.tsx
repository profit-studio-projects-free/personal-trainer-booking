import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { useEffect } from 'react'

interface Props {
  open: boolean
  onClose: () => void
  title: string
  subtitle?: string
  children: ReactNode
  footer?: ReactNode
  size?: 'md' | 'lg'
}

export default function Drawer({ open, onClose, title, subtitle, children, footer, size = 'md' }: Props) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-ink-950/70 backdrop-blur" onClick={onClose} aria-hidden />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full flex-col border-l border-bone-100/10 bg-ink-900 shadow-lift ${
          size === 'lg' ? 'sm:w-[640px]' : 'sm:w-[480px]'
        }`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-bone-100/10 px-6 py-5">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone-300/60">
              FORGE
            </div>
            <h3 className="mt-1 text-xl font-bold tracking-tight text-bone-50">{title}</h3>
            {subtitle && <p className="mt-1 text-[13px] text-bone-300/70">{subtitle}</p>}
          </div>
          <button
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-full border border-bone-100/10 bg-white/[0.04] text-bone-300 transition hover:bg-white/[0.08] hover:text-bone-50"
            aria-label="Close"
          >
            <X size={15} />
          </button>
        </div>

        <div className="scrollbar-thin flex-1 overflow-y-auto px-6 py-6">{children}</div>

        {footer && (
          <div className="border-t border-bone-100/10 bg-ink-900/80 px-6 py-4">{footer}</div>
        )}
      </aside>
    </div>
  )
}
