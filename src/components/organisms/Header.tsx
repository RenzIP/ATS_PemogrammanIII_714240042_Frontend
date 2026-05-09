import { DatabaseZap, Menu } from 'lucide-react'
import { baseURL } from '../../services/api'

interface HeaderProps {
  sidebarOpen: boolean
  onMenuClick: () => void
}

export function Header({ sidebarOpen, onMenuClick }: HeaderProps) {
  return (
    <header className="topbar">
      <div className="topbar-main">
        <button
          className="menu-toggle"
          type="button"
          aria-label={sidebarOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={sidebarOpen}
          aria-controls="app-sidebar"
          onClick={onMenuClick}
        >
          <Menu size={20} />
        </button>
        <div>
          <p className="eyebrow">Freelance Operations</p>
          <h1>Aplikasi Manajemen Freelance</h1>
          <p className="topbar-subtitle">Pantau freelancer, klien, proyek, dan pembayaran dari REST API backend.</p>
        </div>
      </div>
      <div className="api-status" title={baseURL}>
        <DatabaseZap size={18} />
        <span>{baseURL}</span>
      </div>
    </header>
  )
}
