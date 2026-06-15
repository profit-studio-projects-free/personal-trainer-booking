import type { ReactNode } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthProvider'
import { ArrowLeft, Loader2, LogOut, ShieldAlert } from 'lucide-react'

export default function RequireAdmin({ children }: { children: ReactNode }) {
  const { session, isAdmin, loading, adminCheckLoading, signOut } = useAuth()

  if (loading || adminCheckLoading) {
    return (
      <div className="grid min-h-screen place-items-center bg-ink-950">
        <div className="flex flex-col items-center gap-3 text-bone-300/70">
          <Loader2 className="animate-spin text-volt-300" size={26} />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
            Verifying access
          </span>
        </div>
      </div>
    )
  }

  if (!session) {
    return <Navigate to="/admin/login" replace />
  }

  if (!isAdmin) {
    return (
      <div className="grid min-h-screen place-items-center bg-ink-950 px-6">
        <div className="max-w-md text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-ember-400/30 bg-ember-500/10 text-ember-400">
            <ShieldAlert size={22} />
          </div>
          <h1 className="display mt-5 text-[40px] leading-tight tracking-tight text-bone-50">
            You&rsquo;re signed in,
            <br />
            but not as an admin.
          </h1>
          <p className="mt-3 text-[14px] text-bone-300/70">
            Your account doesn&rsquo;t have access to the trainer dashboard. If this is a mistake,
            ask your studio admin to add your user to the admin list.
          </p>
          <div className="mt-7 flex justify-center gap-3">
            <Link to="/" className="btn-secondary">
              <ArrowLeft size={14} /> Back to site
            </Link>
            <button onClick={signOut} className="btn-primary">
              <LogOut size={14} /> Sign out
            </button>
          </div>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
