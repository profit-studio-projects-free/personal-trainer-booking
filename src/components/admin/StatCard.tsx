import type { LucideIcon } from 'lucide-react'

interface Props {
  label: string
  value: string | number
  hint?: string
  icon: LucideIcon
  accent?: 'volt' | 'ember' | 'bone'
}

const ACCENTS = {
  volt: 'from-volt-300/15 to-transparent text-volt-300',
  ember: 'from-ember-500/15 to-transparent text-ember-400',
  bone: 'from-white/[0.05] to-transparent text-bone-100',
}

export default function StatCard({ label, value, hint, icon: Icon, accent = 'bone' }: Props) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-bone-100/10 bg-gradient-to-b from-ink-800/70 to-ink-900/90 p-5 shadow-card">
      <div
        className={`pointer-events-none absolute -top-12 -right-10 h-32 w-32 rounded-full bg-gradient-to-br ${ACCENTS[accent]} opacity-60 blur-2xl`}
      />
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone-300/60">
          {label}
        </span>
        <span
          className={`grid h-8 w-8 place-items-center rounded-lg bg-white/[0.04] ${
            ACCENTS[accent].split(' ').slice(-1)[0]
          }`}
        >
          <Icon size={14} />
        </span>
      </div>
      <div className="mt-3 font-display text-5xl tracking-tight text-bone-50">
        {value}
      </div>
      {hint && <div className="mt-1 text-[12px] text-bone-300/60">{hint}</div>}
    </div>
  )
}
