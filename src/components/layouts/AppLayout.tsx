import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from '../organisms/Header'
import { Sidebar } from '../organisms/Sidebar'

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setSidebarOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSidebarOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  useEffect(() => {
    const originalOverflow = document.body.style.overflow

    if (sidebarOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = originalOverflow
    }

    return () => {
      document.body.style.overflow = originalOverflow
    }
  }, [sidebarOpen])

  return (
    <div className={`app-shell ${sidebarOpen ? 'sidebar-open' : ''}`}>
      <button
        className="sidebar-backdrop"
        type="button"
        aria-label="Tutup menu"
        onClick={() => setSidebarOpen(false)}
      />
      <Sidebar onNavigate={() => setSidebarOpen(false)} />
      <main className="main-shell">
        <Header sidebarOpen={sidebarOpen} onMenuClick={() => setSidebarOpen((isOpen) => !isOpen)} />
        <Outlet />
      </main>
    </div>
  )
}
