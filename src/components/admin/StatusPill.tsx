import type { AppointmentStatus } from '../../types/database'

const STYLES: Record<AppointmentStatus, string> = {
  pending: 'border-amber-300/30 bg-amber-300/10 text-amber-200',
  confirmed: 'border-volt-300/30 bg-volt-300/10 text-volt-200',
  completed: 'border-bone-100/15 bg-white/[0.05] text-bone-200',
  cancelled: 'border-ember-400/30 bg-ember-500/10 text-ember-300',
}

const DOT: Record<AppointmentStatus, string> = {
  pending: 'bg-amber-300',
  confirmed: 'bg-volt-300',
  completed: 'bg-bone-200',
  cancelled: 'bg-ember-400',
}

export default function StatusPill({ status }: { status: AppointmentStatus }) {
  return (
    <span className={`pill border ${STYLES[status]}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${DOT[status]}`} />
      <span className="capitalize">{status}</span>
    </span>
  )
}
