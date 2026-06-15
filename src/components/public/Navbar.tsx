import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Logo from '../shared/Logo'

interface Props {
  onBookClick: () => void
  onNav: (id: string) => void
  trainerName?: string
}

export default function Navbar({ onBookClick, onNav, trainerName }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const items: { label: string; id: string }[] = [
    { label: 'Programs', id: 'services' },
    { label: 'Approach', id: 'about' },
    { label: 'Schedule', id: 'booking' },
    { label: 'Contact', id: 'footer' },
  ]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-bone-100/10 bg-ink-950/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2.5 group">
          <Logo />
          <div className="leading-tight">
            <div className="text-[15px] font-bold tracking-tight text-bone-50">
              {trainerName || 'FORGE'}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone-300/60">
              Personal Training
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {items.map((it) => (
            <button
              key={it.id}
              onClick={() => onNav(it.id)}
              className="rounded-full px-3.5 py-2 text-sm text-bone-200 transition-colors hover:bg-white/5 hover:text-bone-50"
            >
              {it.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/admin/login"
            className="hidden rounded-full px-3.5 py-2 text-xs font-medium text-bone-300/80 transition-colors hover:bg-white/5 hover:text-bone-50 md:inline-flex"
          >
            Trainer Login
          </Link>
          <button onClick={onBookClick} className="btn-primary !px-5 !py-2.5 !text-[13px]">
            Book a Session
            <ArrowUpRight size={14} strokeWidth={2.5} />
          </button>
          <button
            className="rounded-full border border-bone-100/10 bg-white/5 p-2.5 text-bone-100 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-bone-100/10 bg-ink-950/95 px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {items.map((it) => (
              <button
                key={it.id}
                onClick={() => {
                  setOpen(false)
                  onNav(it.id)
                }}
                className="rounded-xl px-3 py-3 text-left text-sm text-bone-200 hover:bg-white/5"
              >
                {it.label}
              </button>
            ))}
            <Link
              to="/admin/login"
              className="rounded-xl px-3 py-3 text-sm text-bone-300/80 hover:bg-white/5"
              onClick={() => setOpen(false)}
            >
              Trainer Login
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
