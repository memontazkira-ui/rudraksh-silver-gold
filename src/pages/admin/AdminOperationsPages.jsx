import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import AdminLayout from '../../components/AdminLayout'
import { useStore } from '../../context/StoreContext'
import { formatDate, formatINR } from '../../utils/formatters'

export function AdminCustomersPage() {
  const { customers } = useStore()
  const [search, setSearch] = useState('')
  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      (c.city || '').toLowerCase().includes(search.toLowerCase())
  )

  return (
    <AdminLayout title="Customer CRM" subtitle="Patron directory, loyalty tiers, and lifetime purchase value.">
      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          className="form-input"
          style={{ maxWidth: 360 }}
          placeholder="Search patron name, email, or city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="data-table-wrap">
        <table className="data-table">
          <thead><tr><th>Patron</th><th>Contact</th><th>Tier</th><th>Points</th><th>Orders</th><th>Lifetime Spend</th></tr></thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id}>
                <td><strong>{c.name}</strong><div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{c.city || 'India'} · Joined {c.joinedAt}</div></td>
                <td>{c.email}<div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{c.phone}</div></td>
                <td><span className="badge badge-gold">{c.tier}</span></td>
                <td>{c.loyaltyPoints || 0}</td>
                <td>{c.totalOrders || 0}</td>
                <td><strong>{formatINR(c.totalSpent || 0)}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  )
}

export function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useStore()

  return (
    <AdminLayout title="Order Management" subtitle="Verify quality milestones, dispatch armoured couriers, and update fulfilment status.">
      <div className="data-table-wrap">
        <table className="data-table">
          <thead><tr><th>Order #</th><th>Patron</th><th>Items</th><th>Total</th><th>Payment</th><th>Fulfilment Status</th></tr></thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>
                  <strong className="mono">{o.orderNumber}</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>{formatDate(o.createdAt)}</div>
                </td>
                <td>
                  {o.customerName}
                  <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{o.shippingAddress?.city}</div>
                </td>
                <td>{o.items?.map((i) => `${i.name} ×${i.quantity}`).join(', ')}</td>
                <td><strong>{formatINR(o.total)}</strong></td>
                <td><span className="badge badge-info">{o.paymentStatus}</span></td>
                <td>
                  <select
                    className="form-select"
                    style={{ minWidth: 155, padding: '7px 10px' }}
                    value={o.status}
                    onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                  >
                    <option value="Confirmed">Confirmed</option>
                    <option value="Quality Check">Quality Check</option>
                    <option value="In Transit">In Transit</option>
                    <option value="Delivered">Delivered</option>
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

export function AdminPaymentsPage() {
  const { payments, updatePaymentStatus } = useStore()

  return (
    <AdminLayout title="Payment Management" subtitle="Track gateway settlements, escrow captures, and COD reconciliations.">
      <div className="data-table-wrap">
        <table className="data-table">
          <thead><tr><th>Payment ID</th><th>Order #</th><th>Patron</th><th>Method</th><th>Gateway Ref</th><th>Amount</th><th>Status</th></tr></thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id}>
                <td className="mono">{p.id}</td>
                <td className="mono">{p.orderNumber}</td>
                <td>{p.customerName}</td>
                <td>{p.method}</td>
                <td className="mono">{p.gatewayRef}</td>
                <td><strong>{formatINR(p.amount)}</strong></td>
                <td>
                  <select
                    className="form-select"
                    style={{ padding: '7px 10px' }}
                    value={p.status}
                    onChange={(e) => updatePaymentStatus(p.id, e.target.value)}
                  >
                    <option value="Settled">Settled</option>
                    <option value="Pending">Pending</option>
                    <option value="Refunded">Refunded</option>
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

export function AdminCouponsPage() {
  const { coupons, addCoupon, toggleCoupon, deleteCoupon } = useStore()
  const [form, setForm] = useState({ code: '', discountType: 'percent', value: 10, minOrder: 20000, maxDiscount: 10000, description: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.code.trim()) return
    addCoupon({
      ...form,
      value: Number(form.value),
      minOrder: Number(form.minOrder),
      maxDiscount: Number(form.maxDiscount),
    })
    setForm({ code: '', discountType: 'percent', value: 10, minOrder: 20000, maxDiscount: 10000, description: '' })
  }

  return (
    <AdminLayout title="Coupon Management" subtitle="Issue promotional privilege codes and control checkout redemption rules.">
      <div className="grid-2" style={{ gridTemplateColumns: '1fr 1.6fr', gap: 24, alignItems: 'start' }}>
        <form onSubmit={handleSubmit} className="luxury-card" style={{ padding: 24 }}>
          <h3>Create Privilege Coupon</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="form-group">
              <label className="form-label">Coupon Code *</label>
              <input className="form-input mono" required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} placeholder="AKSHAYA15" />
            </div>
            <div className="form-group">
              <label className="form-label">Type</label>
              <select className="form-select" value={form.discountType} onChange={(e) => setForm({ ...form, discountType: e.target.value })}>
                <option value="percent">Percentage (%)</option>
                <option value="flat">Flat Amount (₹)</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Discount Value</label>
              <input className="form-input" type="number" min={1} value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Min Order (₹)</label>
              <input className="form-input" type="number" min={0} value={form.minOrder} onChange={(e) => setForm({ ...form, minOrder: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <input className="form-input" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <button type="submit" className="btn btn-primary">Create Coupon</button>
          </div>
        </form>

        <div className="data-table-wrap">
          <table className="data-table" style={{ minWidth: 500 }}>
            <thead><tr><th>Code</th><th>Benefit</th><th>Min Order</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {coupons.map((c) => (
                <tr key={c.id}>
                  <td><strong className="mono">{c.code}</strong><div><small style={{ color: 'var(--ink-muted)' }}>{c.description}</small></div></td>
                  <td>{c.discountType === 'percent' ? `${c.value}%` : formatINR(c.value)}</td>
                  <td>{formatINR(c.minOrder)}</td>
                  <td>
                    <button type="button" className={`badge ${c.active ? 'badge-success' : 'badge-warning'}`} style={{ border: 'none' }} onClick={() => toggleCoupon(c.id)}>
                      {c.active ? 'Active' : 'Paused'}
                    </button>
                  </td>
                  <td>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => deleteCoupon(c.id)}>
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

export function AdminBannersPage() {
  const { banners, addBanner, updateBanner, deleteBanner } = useStore()
  const [form, setForm] = useState({
    eyebrow: 'NEW CAMPAIGN',
    title: '',
    subtitle: '',
    ctaLabel: 'Explore Collection',
    ctaLink: '/collections/gold',
    image: '/images/banners/banner-emerald-bridal.png',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    addBanner(form)
    setForm({ ...form, title: '', subtitle: '' })
  }

  return (
    <AdminLayout title="Banner Management" subtitle="Publish or toggle luxury hero campaign banners across the homepage.">
      <div className="grid-2" style={{ gridTemplateColumns: '1fr 1.5fr', gap: 24, alignItems: 'start' }}>
        <form onSubmit={handleSubmit} className="luxury-card" style={{ padding: 24 }}>
          <h3>Add Homepage Banner</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="form-group">
              <label className="form-label">Eyebrow</label>
              <input className="form-input" value={form.eyebrow} onChange={(e) => setForm({ ...form, eyebrow: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Headline *</label>
              <input className="form-input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Subtitle</label>
              <textarea className="form-textarea" rows={2} value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Banner Image</label>
              <select className="form-select" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })}>
                <option value="/images/banners/banner-emerald-bridal.png">Emerald Bridal Display</option>
                <option value="/images/banners/banner-floral-pendant.png">Floral Diamond Pendant</option>
                <option value="/images/banners/banner-earring-luxe.png">Sculpted Gold Earrings</option>
                <option value="/images/banners/banner-ring-solitaire.png">Solitaire Ring Display</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary">Publish Banner</button>
          </div>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {banners.map((b) => (
            <div key={b.id} className="luxury-card" style={{ padding: 16, display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
              <img src={b.image} alt={b.title} style={{ width: 130, height: 78, objectFit: 'cover', borderRadius: 8 }} />
              <div style={{ flex: 1, minWidth: 180 }}>
                <span className="eyebrow" style={{ marginBottom: 2 }}>{b.eyebrow}</span>
                <h4 style={{ margin: '0 0 4px' }}>{b.title}</h4>
                <p style={{ margin: 0, fontSize: '0.82rem' }}>{b.subtitle}</p>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className={`badge ${b.active ? 'badge-success' : 'badge-warning'}`}
                  style={{ border: 'none' }}
                  onClick={() => updateBanner(b.id, { active: !b.active })}
                >
                  {b.active ? 'Live' : 'Hidden'}
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => deleteBanner(b.id)}>
                  <Trash2 size={14} color="var(--status-danger)" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  )
}
