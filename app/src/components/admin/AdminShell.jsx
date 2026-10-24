import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import AdminSidebar from './AdminSidebar'
import AdminTopbar from './AdminTopbar'

export default function AdminShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#0d0e1f]">
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <AdminTopbar onMenuClick={() => setSidebarOpen(true)} />

      {/* Main content — offset by sidebar width on desktop, topbar height always */}
      <main className="md:ml-60 pt-14 min-h-screen">
        <Outlet />
      </main>
    </div>
  )
}
