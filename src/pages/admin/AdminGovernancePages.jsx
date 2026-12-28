import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import AdminLayout from '../../components/AdminLayout'
import { useStore } from '../../context/StoreContext'
import { formatINR } from '../../utils/formatters'

export function AdminAppointmentsPage() {
  const { appointments, updateAppointmentStatus } = useStore()

  return (
    <AdminLayout title="Appointment Management" subtitle="Manage bridal salon viewings and virtual video consultations.">
      <div className="data-table-wrap">
        <table className="data-table">
          <thead><tr><th>Ref ID</th><th>Patron</th><th>Boutique / Salon</th><th>Service</th><th>Schedule</th><th>Status</th></tr></thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a.id}>
                <td className="mono">{a.id}</td>
                <td><strong>{a.name}</strong><div><small style={{ color: 'var(--ink-muted)' }}>{a.phone} · {a.email}</small></div></td>
                <td>{a.store}</td>
                <td>{a.service}<div><small style={{ color: 'var(--ink-muted)' }}>{a.notes}</small></div></td>
                <td>{a.date} · {a.slot}</td>
                <td>
                  <select className="form-select" style={{ padding: '7px 10px' }} value={a.status} onChange={(e) => updateAppointmentStatus(a.id, e.target.value)}>
                    <option>Confirmed</option>
                    <option>Pending</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  )
}

export function AdminReportsPage() {
  const { products, orders, payments, customers } = useStore()
  const totalSales = orders.reduce((s, o) => s + o.total, 0)
  const avgOrder = orders.length ? Math.round(totalSales / orders.length) : 0
  const totalVaultUnits = products.reduce((s, p) => s + p.stock, 0)
  const totalVaultValue = products.reduce((s, p) => s + p.price * p.stock, 0)

  const categoryPerformance = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + p.price * p.stock
    return acc
  }, {})

  return (
    <AdminLayout title="Reports & Analytics" subtitle="Financial ledger, inventory valuation, and category performance metrics.">
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="luxury-card" style={{ padding: 20 }}>
          <span className="form-label">Gross Sales</span>
          <h2 style={{ margin: '8px 0 0' }}>{formatINR(totalSales)}</h2>
        </div>
        <div className="luxury-card" style={{ padding: 20 }}>
          <span className="form-label">Avg Order Value</span>
          <h2 style={{ margin: '8px 0 0' }}>{formatINR(avgOrder)}</h2>
        </div>
        <div className="luxury-card" style={{ padding: 20 }}>
          <span className="form-label">Vault Units</span>
          <h2 style={{ margin: '8px 0 0' }}>{totalVaultUnits} pcs</h2>
        </div>
        <div className="luxury-card" style={{ padding: 20 }}>
          <span className="form-label">Vault Asset Value</span>
          <h2 style={{ margin: '8px 0 0' }}>{formatINR(totalVaultValue)}</h2>
        </div>
      </div>

      <div className="grid-2">
        <div className="luxury-card" style={{ padding: 24 }}>
          <h3 style={{ marginBottom: 16 }}>Inventory Value By Category</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {Object.entries(categoryPerformance).map(([cat, val]) => {
              const pct = totalVaultValue ? Math.min(100, Math.round((val / totalVaultValue) * 100)) : 0
              return (
                <div key={cat}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: 4 }}>
                    <span>{cat}</span>
                    <strong>{formatINR(val)} ({pct}%)</strong>
                  </div>
                  <div style={{ height: 8, background: 'var(--bg-alabaster)', borderRadius: 999, overflow: 'hidden' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg, var(--gold-deep), var(--gold-primary))' }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="luxury-card" style={{ padding: 24 }}>
          <h3 style={{ marginBottom: 14 }}>Settlement &amp; Patron Summary</h3>
          <p>Settled Payments: <strong>{payments.filter((p) => p.status === 'Settled').length}</strong> / {payments.length}</p>
          <p>Active Patron CRM Base: <strong>{customers.length} patrons</strong></p>
          <p style={{ margin: 0 }}>Top Performing Tier: <strong>Royal &amp; Gold Patrons</strong></p>
        </div>
      </div>
    </AdminLayout>
  )
}

export function AdminEmployeesPage() {
  const { employees, addEmployee, toggleEmployeeStatus, deleteEmployee } = useStore()
  const [form, setForm] = useState({ name: '', email: '', role: 'catalog_editor', department: 'Gemology & Catalog' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim()) return
    addEmployee(form)
    setForm({ name: '', email: '', role: 'catalog_editor', department: 'Gemology & Catalog' })
  }

  return (
    <AdminLayout title="Employee & Role Management" subtitle="Assign least-privilege Firestore admin roles and manage staff access.">
      <div className="grid-2" style={{ gridTemplateColumns: '1fr 1.6fr', gap: 24, alignItems: 'start' }}>
        <form onSubmit={handleSubmit} className="luxury-card" style={{ padding: 24 }}>
          <h3>Add Staff Member</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="form-group">
              <label className="form-label">Staff Full Name *</label>
              <input className="form-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Official Email *</label>
              <input className="form-input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Admin Role</label>
              <select className="form-select" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                <option value="super_admin">Super Admin</option>
                <option value="manager">Store &amp; Order Manager</option>
                <option value="catalog_editor">Catalog Editor</option>
                <option value="support">Concierge Support</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Department</label>
              <input className="form-input" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
            </div>
            <button type="submit" className="btn btn-primary">Grant Staff Access</button>
          </div>
        </form>

        <div className="data-table-wrap">
          <table className="data-table" style={{ minWidth: 500 }}>
            <thead><tr><th>Staff</th><th>Role</th><th>Department</th><th>Access</th><th>Action</th></tr></thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td><strong>{emp.name}</strong><div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{emp.email}</div></td>
                  <td><span className="badge badge-gold">{emp.role}</span></td>
                  <td>{emp.department}</td>
                  <td>
                    <button type="button" className={`badge ${emp.active ? 'badge-success' : 'badge-danger'}`} style={{ border: 'none' }} onClick={() => toggleEmployeeStatus(emp.id)}>
                      {emp.active ? 'Active' : 'Revoked'}
                    </button>
                  </td>
                  <td>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => deleteEmployee(emp.id)}>
                      <Trash2 size={14} color="var(--status-danger)" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  )
}

export function AdminSettingsPage() {
  const { settings, updateSettings } = useStore()
  const [form, setForm] = useState({
    brandName: settings.brandName,
    supportEmail: settings.supportEmail,
    supportPhone: settings.supportPhone,
    freeShippingThreshold: settings.freeShippingThreshold,
    gold24k: settings.metalRates.gold24k,
    gold22k: settings.metalRates.gold22k,
    gold18k: settings.metalRates.gold18k,
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    updateSettings({
      brandName: form.brandName,
      supportEmail: form.supportEmail,
      supportPhone: form.supportPhone,
      freeShippingThreshold: Number(form.freeShippingThreshold),
      metalRates: {
        gold24k: Number(form.gold24k),
        gold22k: Number(form.gold22k),
        gold18k: Number(form.gold18k),
        updatedAt: 'Updated just now',
      },
    })
  }

  return (
    <AdminLayout title="Storefront & Bullion Settings" subtitle="Update daily gold rate ticker, concierge contact info, and shipping thresholds.">
      <form onSubmit={handleSubmit} className="luxury-card" style={{ padding: 28, maxWidth: 820 }}>
        <h3 style={{ marginBottom: 16 }}>Live Daily Gold Rates (INR / gram)</h3>
        <div className="form-grid" style={{ marginBottom: 24 }}>
          <div className="form-group">
            <label className="form-label">24K Gold (999)</label>
            <input className="form-input" type="number" value={form.gold24k} onChange={(e) => setForm({ ...form, gold24k: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">22K Gold (916)</label>
            <input className="form-input" type="number" value={form.gold22k} onChange={(e) => setForm({ ...form, gold22k: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">18K Gold (750)</label>
            <input className="form-input" type="number" value={form.gold18k} onChange={(e) => setForm({ ...form, gold18k: e.target.value })} />
          </div>
        </div>

        <h3 style={{ marginBottom: 16 }}>Storefront Configuration</h3>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Brand Name</label>
            <input className="form-input" value={form.brandName} onChange={(e) => setForm({ ...form, brandName: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Support Email</label>
            <input className="form-input" value={form.supportEmail} onChange={(e) => setForm({ ...form, supportEmail: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Support Phone</label>
            <input className="form-input" value={form.supportPhone} onChange={(e) => setForm({ ...form, supportPhone: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Free Insured Shipping Above (INR)</label>
            <input className="form-input" type="number" value={form.freeShippingThreshold} onChange={(e) => setForm({ ...form, freeShippingThreshold: e.target.value })} />
          </div>
        </div>

        <button type="submit" className="btn btn-primary" style={{ marginTop: 22 }}>
          Save Storefront Settings
        </button>
      </form>
    </AdminLayout>
  )
}
