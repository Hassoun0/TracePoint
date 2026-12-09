import { useState, useRef, useEffect } from 'react'
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { LayoutDashboard, FolderSearch, Archive, Network, History, FileText, Settings, LogOut, Menu, PanelLeftClose, PanelLeftOpen, Bell, X } from 'lucide-react'
import Logo from '../common/Logo.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { formatDateTime } from '../../utils/format.js'

const nav = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/investigations', label: 'Investigations', icon: FolderSearch },
  { to: '/evidence', label: 'Evidence Library', icon: Archive },
  { to: '/relationships', label: 'Relationship Explorer', icon: Network },
  { to: '/timeline', label: 'Timeline', icon: History },
  { to: '/reports', label: 'Reports', icon: FileText },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function DashboardLayout() {
  const { user, logout, activities, settings, toast } = useApp()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [bellOpen, setBellOpen] = useState(false)
  const bellRef = useRef(null)

  useEffect(() => { setMobileOpen(false); setBellOpen(false) }, [pathname])
  useEffect(() => {
    const close = (e) => bellRef.current && !bellRef.current.contains(e.target) && setBellOpen(false)
    document.addEventListener('mousedown', close); return () => document.removeEventListener('mousedown', close)
  }, [])

  const handleLogout = () => { logout(); toast('Signed out', 'info'); navigate('/') }
  const wide = !collapsed
  const recent = activities.slice(0, 5)
  const initials = user.name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()

  const linkCls = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${isActive ? 'bg-primary/15 text-primary' : 'text-muted hover:bg-line/40 hover:text-ink'}`

  const Sidebar = ({ showText }) => (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between px-4">
        <Logo text={showText} />
        {mobileOpen && <button className="text-muted" aria-label="Close menu" onClick={() => setMobileOpen(false)}><X size={20} /></button>}
      </div>
      <nav className="flex-1 space-y-1 px-3 py-2" aria-label="Main">
        {nav.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={linkCls} title={label}>
            <Icon size={18} className="shrink-0" />{showText && <span className="truncate">{label}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="space-y-2 border-t border-line p-3">
        {showText && <p className="px-3 text-xs leading-relaxed text-muted">Demo mode: all data is fictional and analysis is simulated.</p>}
        <button onClick={handleLogout} title="Logout" className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-danger/10 hover:text-danger">
          <LogOut size={18} className="shrink-0" />{showText && 'Logout'}
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen">
      <aside className={`fixed inset-y-0 left-0 z-30 hidden border-r border-line bg-sidebar transition-[width] duration-200 lg:block ${wide ? 'w-64' : 'w-[72px]'}`}>
        <Sidebar showText={wide} />
      </aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 max-w-[85vw] border-r border-line bg-sidebar"><Sidebar showText /></aside>
        </div>
      )}
      <div className={`transition-[padding] duration-200 ${wide ? 'lg:pl-64' : 'lg:pl-[72px]'}`}>
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-line bg-bg/90 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-2">
            <button className="rounded-lg p-2 text-muted hover:bg-line/40 lg:hidden" aria-label="Open menu" onClick={() => setMobileOpen(true)}><Menu size={20} /></button>
            <button className="hidden rounded-lg p-2 text-muted hover:bg-line/40 lg:block" aria-label="Toggle sidebar" onClick={() => setCollapsed((c) => !c)}>
              {wide ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
            </button>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative" ref={bellRef}>
              <button className="relative rounded-lg p-2 text-muted hover:bg-line/40" aria-label="Recent notifications" onClick={() => setBellOpen((o) => !o)}>
                <Bell size={20} />{settings.notifyActivity && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent" />}
              </button>
              {bellOpen && (
                <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-line bg-card p-2 shadow-2xl">
                  <p className="px-3 py-2 text-sm font-semibold">Recent activity</p>
                  {settings.notifyActivity ? recent.map((a) => (
                    <div key={a.id} className="rounded-lg px-3 py-2 text-sm hover:bg-line/30">
                      <p className="line-clamp-2">{a.description}</p><p className="text-xs text-muted">{formatDateTime(a.at)}</p>
                    </div>
                  )) : <p className="px-3 pb-3 text-sm text-muted">Activity notifications are turned off in Settings.</p>}
                </div>
              )}
            </div>
            <button onClick={() => navigate('/settings')} className="flex items-center gap-2.5 rounded-lg p-1.5 hover:bg-line/40" aria-label="Open profile settings">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-xs font-semibold text-white">{initials}</span>
              <span className="hidden text-left sm:block"><span className="block text-sm font-medium leading-tight">{user.name}</span><span className="block text-xs text-muted">{user.email}</span></span>
            </button>
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl p-4 sm:p-6"><Outlet /></main>
      </div>
    </div>
  )
}
