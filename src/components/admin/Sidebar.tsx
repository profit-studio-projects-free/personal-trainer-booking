import { NavLink } from 'react-router-dom'
import {
  CalendarDays,
  ClipboardList,
  Clock,
  LayoutDashboard,
  CalendarOff,
  LogOut,
  Settings2,
  X,
} from 'lucide-react'
import Logo from '../shared/Logo'
import { useAuth } from '../../context/AuthProvider'

interface Props {
  mobileOpen: boolean
  onCloseMobile: () => void
}

export default function Sidebar({ mobileOpen, onCloseMobile }: Props) {
  const { signOut, user } = useAuth()

  const items = [
    { to: '/admin/overview', label: 'Overview', icon: LayoutDashboard },
    { to: '/admin/appointments', label: 'Appointments', icon: CalendarDays },
    { to: '/admin/services', label: 'Services', icon: ClipboardList },
    { to: '/admin/hours', label: 'Business Hours', icon: Clock },
    { to: '/admin/blocked-dates', label: 'Blocked Dates', icon: CalendarOff },
    { to: '/admin/settings', label: 'Trainer Settings', icon: Settings2 },
  ]

  const inner = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 px-5 pt-6 pb-3">
        <Logo />
        <div className="leading-tight">
          <div className="text-[14px] font-bold text-bone-50">FORGE</div>
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone-300/60">
            Trainer dashboard
          </div>
        </div>
        <button
          className="ml-auto rounded-full p-1.5 text-bone-300/70 hover:bg-white/5 hover:text-bone-50 lg:hidden"
          onClick={onCloseMobile}
          aria-label="Close menu"
        >
          <X size={16} />
        </button>
      </div>

      <nav className="mt-6 flex-1 px-3">
        <div className="px-3 pb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-bone-300/50">
          Manage
        </div>
        <ul className="space-y-1">
          {items.map((it) => (
            <li key={it.to}>
              <NavLink
                to={it.to}
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  [
                    'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition-all',
                    isActive
                      ? 'bg-volt-300/10 text-volt-200 shadow-[inset_0_0_0_1px_rgba(191,255,63,0.18)]'
                      : 'text-bone-200 hover:bg-white/[0.04] hover:text-bone-50',
                  ].join(' ')
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={[
                        'grid h-7 w-7 place-items-center rounded-lg transition-colors',
                        isActive
                          ? 'bg-volt-300 text-ink-950'
                          : 'bg-white/[0.04] text-bone-300/80 group-hover:text-bone-50',
                      ].join(' ')}
                    >
                      <it.icon size={14} />
                    </span>
                    {it.label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="m-3 rounded-2xl border border-bone-100/10 bg-gradient-to-br from-ink-800 to-ink-900 p-4">
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone-300/60">
          Signed in as
        </div>
        <div className="mt-1 truncate text-[13px] font-semibold text-bone-50">
          {user?.email ?? 'Trainer'}
        </div>
        <button
          onClick={signOut}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-bone-100/10 bg-white/[0.03] px-3 py-2 text-[12.5px] font-medium text-bone-100 transition hover:border-bone-100/20 hover:bg-white/[0.07]"
        >
          <LogOut size={13} /> Sign out
        </button>
      </div>
    </div>
  )

  return (
    <>
      <aside className="sticky top-0 hidden h-screen border-r border-bone-100/10 bg-ink-900/60 lg:block">
        {inner}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-ink-950/70 backdrop-blur"
            onClick={onCloseMobile}
            aria-hidden
          />
          <aside className="absolute left-0 top-0 h-full w-[280px] border-r border-bone-100/10 bg-ink-900">
            {inner}
          </aside>
        </div>
      )}
    </>
  )
}
