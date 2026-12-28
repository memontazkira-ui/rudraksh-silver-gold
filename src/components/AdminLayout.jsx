import { Link, NavLink, Navigate, useNavigate } from 'react-router-dom'
import {
  BarChart3,
  Boxes,
  CalendarClock,
  CreditCard,
  FolderTree,
  Gem,
  Image,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  Settings,
  ShoppingCart,
  Store,
  Tag,
  UserCog,
  Users,
} from 'lucide-react'
import { useStore } from '../context/StoreContext'
import './AdminLayout.css'

const ADMIN_LINKS = [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Products', to: '/admin/products', icon: Gem },
  { label: 'Add Product', to: '/admin/products/new', icon: PlusCircle },
  { label: 'Categories', to: '/admin/categories', icon: FolderTree },
  { label: 'Inventory', to: '/admin/inventory', icon: Boxes },
  { label: 'Customers CRM', to: '/admin/customers', icon: Users },
  { label: 'Orders', to: '/admin/orders', icon: ShoppingCart },
  { label: 'Payments', to: '/admin/payments', icon: CreditCard },
  { label: 'Coupons', to: '/admin/coupons', icon: Tag },
  { label: 'Banners', to: '/admin/banners', icon: Image },
  { label: 'Appointments', to: '/admin/appointments', icon: CalendarClock },
  { label: 'Reports & Analytics', to: '/admin/reports', icon: BarChart3 },
  { label: 'Employees', to: '/admin/employees', icon: UserCog },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
]

export default function AdminLayout({ title, subtitle, children }) {
  const { adminUser, logoutAdmin, toast } = useStore()
  const navigate = useNavigate()

  if (!adminUser || !adminUser.active) {
    return <Navigate to="/admin/login" replace />
  }

  return (
    <div className="rsg-admin-shell">
      <aside className="rsg-admin-sidebar">
        <div>
          <Link to="/admin" className="rsg-brand">
            <span className="rsg-brand-title" style={{ color: '#fff', fontSize: '1.35rem' }}>
              RUDRAKSH
            </span>
            <span className="rsg-brand-sub">ATELIER ADMIN</span>
          </Link>
        </div>

        <nav className="rsg-admin-nav" aria-label="Admin Navigation">
          {ADMIN_LINKS.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `rsg-admin-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: 16, borderTop: '1px solid rgba(200,164,107,0.18)', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Link to="/" className="rsg-admin-link">
            <Store size={16} />
            <span>View Storefront</span>
          </Link>
          <button
            type="button"
            className="rsg-admin-link"
            style={{ background: 'transparent', border: 'none', textAlign: 'left' }}
            onClick={async () => {
              await logoutAdmin()
              navigate('/admin/login')
            }}
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <div className="rsg-admin-main">
        <header className="rsg-admin-topbar">
          <div>
            <h1 style={{ fontSize: '1.65rem', margin: 0 }}>{title}</h1>
            {subtitle && <p style={{ margin: 0, fontSize: '0.86rem' }}>{subtitle}</p>}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span className="badge badge-gold">{adminUser.role?.replace('_', ' ')}</span>
            <div style={{ textAlign: 'right', fontSize: '0.84rem' }}>
              <strong>{adminUser.name}</strong>
              <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>{adminUser.email}</div>
            </div>
          </div>
        </header>

        <main className="rsg-admin-content">{children}</main>
      </div>

      {toast && (
        <div className="toast-banner" role="status">
          <span style={{ fontSize: '0.88rem' }}>{toast.message}</span>
        </div>
      )}
    </div>
  )
}
