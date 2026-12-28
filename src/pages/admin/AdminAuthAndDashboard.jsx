import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AlertTriangle, Boxes, Gem, IndianRupee, Lock, ShieldCheck, ShoppingCart, Users } from 'lucide-react'
import AdminLayout from '../../components/AdminLayout'
import { useStore } from '../../context/StoreContext'
import { formatDate, formatINR } from '../../utils/formatters'

export function AdminLoginPage() {
  const { loginAdmin, loginSandboxDemoAdmin, isFirebaseConfigured } = useStore()
  const navigate = useNavigate()
  const [email, setEmail] = useState('admin@rudrakshjewels.in')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await loginAdmin({ email, password })
      navigate('/admin')
    } catch (err) {
      setError(err.message || 'Verification failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div className="luxury-card" style={{ maxWidth: 460, width: '100%', padding: 34 }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <span className="eyebrow">RUDRAKSH SILVER &amp; GOLD</span>
          <h1 style={{ fontSize: '2rem', marginBottom: 6 }}>Atelier Admin Portal</h1>
          <p style={{ fontSize: '0.88rem', margin: 0 }}>
            Role-verified executive access for catalog, inventory, CRM, and orders.
          </p>
        </div>

        {error && <div className="badge badge-danger" style={{ width: '100%', padding: 10, marginBottom: 14 }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="form-group">
            <label className="form-label">Administrator Email</label>
            <input className="form-input" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Password (min 8 chars)</label>
            <input className="form-input" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button type="submit" className="btn btn-primary" disabled={busy}>
            <Lock size={15} /> {busy ? 'Verifying Role...' : 'Sign In To Admin Atelier'}
          </button>
        </form>

        {!isFirebaseConfigured && (
          <div style={{ marginTop: 18, paddingTop: 18, borderTop: '1px solid var(--border-hairline)', textAlign: 'center' }}>
            <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginBottom: 10 }}>
              Local Sandbox Mode active (no Firebase env keys configured).
            </p>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              style={{ width: '100%' }}
              onClick={() => {
                loginSandboxDemoAdmin()
                navigate('/admin')
              }}
            >
              <ShieldCheck size={15} /> Launch Verified Sandbox Admin Session
            </button>
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: 18 }}>
          <Link to="/" style={{ fontSize: '0.84rem', color: 'var(--gold-deep)' }}>← Return to Customer Storefront</Link>
        </div>
      </div>
    </div>
  )
}

export function AdminDashboardPage() {
  const { products, orders, customers, appointments } = useStore()
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0)
  const lowStock = products.filter((p) => p.stock <= 5)

  const metalRevenue = ['Gold', 'Diamond'].map((metal) => {
    const count = products.filter((p) => p.metal === metal).length
    const stockValue = products
      .filter((p) => p.metal === metal)
      .reduce((s, p) => s + p.price * p.stock, 0)
    return { metal, count, stockValue }
  })

  return (
    <AdminLayout title="Executive Dashboard" subtitle="Live overview of RUDRAKSH SILVER & GOLD vault, orders, and patron CRM.">
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="luxury-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="form-label">Total Revenue</span>
            <IndianRupee size={18} color="var(--gold-deep)" />
          </div>
          <h2 style={{ fontSize: '1.85rem', margin: '8px 0 2px' }}>{formatINR(totalRevenue)}</h2>
          <span style={{ fontSize: '0.78rem', color: 'var(--status-success)' }}>{orders.length} orders processed</span>
        </div>

        <div className="luxury-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="form-label">Active SKUs</span>
            <Gem size={18} color="var(--gold-deep)" />
          </div>
          <h2 style={{ fontSize: '1.85rem', margin: '8px 0 2px' }}>{products.length}</h2>
          <Link to="/admin/products" style={{ fontSize: '0.78rem', color: 'var(--gold-deep)' }}>Manage catalog →</Link>
        </div>

        <div className="luxury-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="form-label">Registered Patrons</span>
            <Users size={18} color="var(--gold-deep)" />
          </div>
          <h2 style={{ fontSize: '1.85rem', margin: '8px 0 2px' }}>{customers.length}</h2>
          <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{appointments.length} salon appointments</span>
        </div>

        <div className="luxury-card" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="form-label">Low Stock Alerts</span>
            <AlertTriangle size={18} color="var(--status-warning)" />
          </div>
          <h2 style={{ fontSize: '1.85rem', margin: '8px 0 2px' }}>{lowStock.length}</h2>
          <Link to="/admin/inventory" style={{ fontSize: '0.78rem', color: 'var(--gold-deep)' }}>Restock vault →</Link>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="luxury-card" style={{ padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h3 style={{ margin: 0 }}>Recent Orders</h3>
            <Link to="/admin/orders" className="btn btn-ghost btn-sm"><ShoppingCart size={14} /> View All</Link>
          </div>
          <div className="data-table-wrap">
            <table className="data-table" style={{ minWidth: 460 }}>
              <thead><tr><th>Order</th><th>Patron</th><th>Total</th><th>Status</th></tr></thead>
              <tbody>
                {orders.slice(0, 5).map((o) => (
                  <tr key={o.id}>
                    <td className="mono">{o.orderNumber}</td>
                    <td>{o.customerName}<div><small style={{ color: 'var(--ink-muted)' }}>{formatDate(o.createdAt)}</small></div></td>
                    <td><strong>{formatINR(o.total)}</strong></td>
                    <td><span className="badge badge-gold">{o.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="luxury-card" style={{ padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h3 style={{ margin: 0 }}>Vault Valuation By Metal</h3>
            <Link to="/admin/reports" className="btn btn-ghost btn-sm"><Boxes size={14} /> Full Reports</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {metalRevenue.map((row) => (
              <div key={row.metal} style={{ padding: 12, borderRadius: 'var(--radius-sm)', background: 'var(--bg-cream)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong>{row.metal}</strong>
                  <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{row.count} unique designs</div>
                </div>
                <strong>{formatINR(row.stockValue)}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      {lowStock.length > 0 && (
        <div className="luxury-card" style={{ padding: 22 }}>
          <h3 style={{ marginBottom: 12 }}>Low Stock Vault Items (≤ 5 units)</h3>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead><tr><th>SKU</th><th>Product</th><th>Metal</th><th>Remaining Stock</th><th>Action</th></tr></thead>
              <tbody>
                {lowStock.map((p) => (
                  <tr key={p.id}>
                    <td className="mono">{p.sku}</td>
                    <td>{p.name}</td>
                    <td>{p.metal}</td>
                    <td><span className="badge badge-warning">{p.stock} left</span></td>
                    <td><Link to={`/admin/products/edit/${p.id}`} className="btn btn-outline btn-sm">Edit</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
