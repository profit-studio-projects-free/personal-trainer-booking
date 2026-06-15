import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface Props {
  icon: LucideIcon
  title: string
  description?: string
  action?: ReactNode
}

export default function EmptyState({ icon: Icon, title, description, action }: Props) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-bone-100/12 bg-white/[0.02] px-6 py-14 text-center">
      <div className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-bone-100/10 bg-white/[0.04] text-bone-300">
        <Icon size={18} />
      </div>
      <h3 className="mt-4 text-base font-bold text-bone-50">{title}</h3>
      {description && (
        <p className="mt-1 max-w-sm text-[13px] leading-relaxed text-bone-300/70">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
