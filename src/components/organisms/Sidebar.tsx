import { NavLink } from 'react-router-dom'
import { BarChart3, LayoutDashboard } from 'lucide-react'
import { entityConfigs } from '../../config/entities'

interface SidebarProps {
  onNavigate?: () => void
}

export function Sidebar({ onNavigate }: SidebarProps) {
  return (
    <aside className="sidebar" id="app-sidebar" aria-label="Sidebar navigation">
      <div className="brand">
        <div className="brand-mark">FM</div>
        <div>
          <strong>FreelanceDesk</strong>
          <span>Management Dashboard</span>
        </div>
      </div>

      <p className="nav-label">Menu Utama</p>
      <nav className="nav" aria-label="Main navigation">
        <NavLink to="/" end onClick={onNavigate}>
          <LayoutDashboard size={18} />
          Overview
        </NavLink>
        <NavLink to="/laporan" onClick={onNavigate}>
          <BarChart3 size={18} />
          Laporan
        </NavLink>
        {entityConfigs.map((entity) => (
          <NavLink key={entity.key} to={entity.route} onClick={onNavigate}>
            {entity.icon}
            {entity.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
