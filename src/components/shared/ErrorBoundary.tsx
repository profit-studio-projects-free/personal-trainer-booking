import { Component, type ReactNode } from 'react'
import { AlertOctagon, RefreshCcw } from 'lucide-react'

interface Props {
  children: ReactNode
}
interface State {
  error: Error | null
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: unknown) {
    // eslint-disable-next-line no-console
    console.error('[FORGE] Render error', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="grid min-h-screen place-items-center bg-ink-950 px-6 text-bone-100">
          <div className="max-w-lg text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-ember-400/30 bg-ember-500/10 text-ember-400">
              <AlertOctagon size={22} />
            </div>
            <h1 className="display mt-5 text-[40px] leading-tight tracking-tight text-bone-50">
              Something tripped during boot.
            </h1>
            <p className="mt-3 text-[14px] text-bone-300/70">
              The app caught a runtime error. Most often this is a missing or invalid Supabase URL
              / anon key in <code className="rounded bg-white/[0.06] px-1.5 py-0.5">.env</code>.
              Set them, then restart the dev server.
            </p>
            <pre className="mx-auto mt-5 max-w-full overflow-x-auto rounded-xl border border-bone-100/10 bg-ink-900/80 p-4 text-left font-mono text-[11.5px] text-bone-300">
{this.state.error.message}
            </pre>
            <button
              onClick={() => window.location.reload()}
              className="btn-primary mt-6 !text-[13px]"
            >
              <RefreshCcw size={13} /> Reload
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
