import { Outlet } from 'react-router-dom'
import Sidebar from '../../components/admin/Sidebar'
import Topbar from '../../components/admin/Topbar'
import { useState } from 'react'

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  return (
    <div className="min-h-screen bg-ink-950 text-bone-100">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[260px_1fr]">
        <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
        <div className="flex min-h-screen flex-col">
          <Topbar onOpenMobile={() => setMobileOpen(true)} />
          <main className="flex-1 px-5 pb-16 pt-6 sm:px-8 lg:px-10">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
