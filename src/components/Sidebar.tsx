import { Activity, BarChart3, LayoutDashboard, ReceiptText } from 'lucide-react'
import type { PageName } from '../types/dashboard'

interface SidebarProps {
  activePage: PageName
  isOpen: boolean
  onNavigate: (page: PageName) => void
}

const navigationItems: { label: PageName; icon: typeof LayoutDashboard }[] = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Analytics', icon: BarChart3 },
  { label: 'Transactions', icon: ReceiptText },
]

export function Sidebar({ activePage, isOpen, onNavigate }: SidebarProps) {
  return (
    <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`} id="mobile-navigation">
      <a className="brand" href="#" onClick={(event) => event.preventDefault()}>
        <span className="brand-mark"><Activity size={19} strokeWidth={2.5} /></span>
        <span>clario</span>
      </a>
      <div className="sidebar-section-label">Workspace</div>
      <nav aria-label="Main navigation" className="sidebar-nav">
        {navigationItems.map(({ label, icon: Icon }) => (
          <button
            aria-current={activePage === label ? 'page' : undefined}
            className={`nav-item ${activePage === label ? 'nav-item--active' : ''}`}
            key={label}
            onClick={() => onNavigate(label)}
          >
            <Icon size={18} />
            <span>{label}</span>
            {label === 'Transactions' && <span className="nav-count">8</span>}
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="help-card">
          <div className="help-card-icon"><Activity size={16} /></div>
          <strong>Need a hand?</strong>
          <p>Our team is here to help you get the most out of Clario.</p>
          <button onClick={() => window.alert('Help center coming soon.')}>Visit help center <span>↗</span></button>
        </div>
        <div className="sidebar-user">
          <div className="avatar avatar--sidebar">JD</div>
          <div className="sidebar-user-copy">
            <strong>Jordan Davis</strong>
            <span>jordan@acme.co</span>
          </div>
          <span className="sidebar-user-menu">•••</span>
        </div>
      </div>
    </aside>
  )
}