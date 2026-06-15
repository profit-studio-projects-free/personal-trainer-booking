import { AlertTriangle, ExternalLink } from 'lucide-react'
import { supabaseConfigured } from '../../lib/supabase'

export default function ConfigBanner() {
  if (supabaseConfigured) return null
  return (
    <div className="fixed inset-x-0 top-0 z-[200] border-b border-amber-300/30 bg-amber-300/10 backdrop-blur">
      <div className="container-x flex flex-wrap items-center justify-between gap-3 py-2.5 text-[12.5px]">
        <div className="flex items-center gap-2 text-amber-100">
          <AlertTriangle size={14} className="text-amber-300" />
          <span>
            <strong className="font-semibold">Supabase not configured.</strong>{' '}
            Add <code className="rounded bg-ink-950/40 px-1.5 py-0.5 text-[11px]">VITE_SUPABASE_URL</code> and{' '}
            <code className="rounded bg-ink-950/40 px-1.5 py-0.5 text-[11px]">VITE_SUPABASE_ANON_KEY</code> to{' '}
            <code className="rounded bg-ink-950/40 px-1.5 py-0.5 text-[11px]">.env</code>, then restart the dev server.
          </span>
        </div>
        <a
          href="https://supabase.com/dashboard"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/30 bg-amber-200/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-100 hover:bg-amber-200/20"
        >
          Open Supabase <ExternalLink size={11} />
        </a>
      </div>
    </div>
  )
}
