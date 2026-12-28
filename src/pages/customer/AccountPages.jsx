import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Award, CheckCircle2, LogOut, Package, Search, Truck, User } from 'lucide-react'
import Layout from '../../components/Layout'
import PageBanner from '../../components/PageBanner'
import { useStore } from '../../context/StoreContext'
import { formatDate, formatINR } from '../../utils/formatters'

export function MyAccountPage() {
  const { customerUser, orders, wishlist, updateCustomerProfile, logout } = useStore()
  const [name, setName] = useState(customerUser?.name || '')
  const [phone, setPhone] = useState(customerUser?.phone || '')

  if (!customerUser) {
    return (
      <Layout>
        <PageBanner eyebrow="PATRON ACCOUNT" title="Sign In Required" breadcrumb={[{ label: 'My Account' }]} />
        <div className="container section-pad" style={{ textAlign: 'center' }}>
          <User size={40} color="var(--gold-primary)" style={{ margin: '0 auto 12px' }} />
          <h2>Access Your RUDRAKSH Patron Vault</h2>
          <p>Sign in or register to view your loyalty points, orders, and saved pieces.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <Link to="/login" className="btn btn-primary">Customer Login</Link>
            <Link to="/register" className="btn btn-outline">Create Account</Link>
          </div>
        </div>
      </Layout>
    )
  }

  const myOrders = orders.filter((o) => o.customerId === customerUser.uid || o.customerEmail === customerUser.email)

  return (
    <Layout>
      <PageBanner
        eyebrow="PATRON PROFILE"
        title={`Welcome, ${customerUser.name}`}
        subtitle={`Tier: ${customerUser.tier || 'Silver Patron'} · ${customerUser.loyaltyPoints || 250} Loyalty Points`}
        breadcrumb={[{ label: 'My Account' }]}
      />
      <section className="section-pad-sm">
        <div className="container">
          <div className="grid-3" style={{ marginBottom: 28 }}>
            <div className="luxury-card" style={{ padding: 22 }}>
              <Award size={24} color="var(--gold-deep)" />
              <h3 style={{ marginTop: 10 }}>{customerUser.tier || 'Gold Patron'}</h3>
              <p style={{ margin: 0 }}>{customerUser.loyaltyPoints || 250} Rudraksh Privilege Points</p>
            </div>
            <div className="luxury-card" style={{ padding: 22 }}>
              <Package size={24} color="var(--gold-deep)" />
              <h3 style={{ marginTop: 10 }}>{myOrders.length} Orders</h3>
              <Link to="/account/orders" style={{ color: 'var(--gold-deep)', fontWeight: 600, fontSize: '0.88rem' }}>View My Orders →</Link>
            </div>
            <div className="luxury-card" style={{ padding: 22 }}>
              <Truck size={24} color="var(--gold-deep)" />
              <h3 style={{ marginTop: 10 }}>{wishlist.length} Wishlisted</h3>
              <Link to="/wishlist" style={{ color: 'var(--gold-deep)', fontWeight: 600, fontSize: '0.88rem' }}>Open Wishlist →</Link>
            </div>
          </div>

          <div className="luxury-card" style={{ padding: 28, maxWidth: 640 }}>
            <h3 style={{ marginBottom: 16 }}>Update Patron Details</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                updateCustomerProfile({ name, phone })
              }}
              className="form-grid"
            >
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input className="form-input" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>
              <div className="form-group full">
                <label className="form-label">Email Address</label>
                <input className="form-input" value={customerUser.email} disabled />
              </div>
              <div className="form-group full" style={{ flexDirection: 'row', gap: 12 }}>
                <button type="submit" className="btn btn-primary">Save Changes</button>
                <button type="button" className="btn btn-ghost" onClick={logout}>
                  <LogOut size={15} /> Sign Out
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export function MyOrdersPage() {
  const { customerUser, orders } = useStore()
  const visibleOrders = customerUser
    ? orders.filter((o) => o.customerId === customerUser.uid || o.customerEmail === customerUser.email)
    : orders

  return (
    <Layout>
      <PageBanner
        eyebrow="PURCHASE HISTORY"
        title="My Orders"
        subtitle="Track insured deliveries, inspect BIS invoices, and view order status."
        breadcrumb={[{ label: 'My Account', to: '/account' }, { label: 'My Orders' }]}
      />
      <section className="section-pad-sm">
        <div className="container">
          {visibleOrders.length === 0 ? (
            <div className="luxury-card" style={{ padding: 48, textAlign: 'center' }}>
              <h3>No Orders Found Yet</h3>
              <p>Begin your heirloom collection with our BIS hallmarked creations.</p>
              <Link to="/jewellery" className="btn btn-primary">Shop Jewellery</Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {visibleOrders.map((order) => (
                <div key={order.id} className="luxury-card" style={{ padding: 22 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
                    <div>
                      <strong className="mono">{order.orderNumber}</strong>
                      <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>Placed {formatDate(order.createdAt)}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className="badge badge-gold">{order.status}</span>
                      <strong>{formatINR(order.total)}</strong>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                    <div style={{ fontSize: '0.9rem' }}>
                      {order.items?.map((i) => `${i.name} (×${i.quantity})`).join(', ')}
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                      <Link to={`/track-order/${order.orderNumber}`} className="btn btn-outline btn-sm">Track Shipment</Link>
                      <Link to={`/order-confirmation/${order.id}`} className="btn btn-ghost btn-sm">View Receipt</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  )
}

export function OrderTrackingPage() {
  const { orderNumber } = useParams()
  const { orders } = useStore()
  const [query, setQuery] = useState(orderNumber || orders[0]?.orderNumber || '')
  const matched = orders.find(
    (o) =>
      o.orderNumber.toLowerCase() === query.trim().toLowerCase() ||
      o.trackingCode.toLowerCase() === query.trim().toLowerCase()
  )

  return (
    <Layout>
      <PageBanner
        eyebrow="ARMOURED LOGISTICS"
        title="Track Your Order"
        subtitle="Enter your RUDRAKSH order number (e.g. RSG-2026-8904) or courier tracking code."
        breadcrumb={[{ label: 'Order Tracking' }]}
      />
      <section className="section-pad-sm">
        <div className="container" style={{ maxWidth: 820 }}>
          <form onSubmit={(e) => e.preventDefault()} className="luxury-card" style={{ padding: 22, display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
            <input
              type="text"
              className="form-input"
              style={{ flex: 1, minWidth: 220 }}
              placeholder="Enter Order Number (e.g. RSG-2026-8904)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              <Search size={15} /> Track Order
            </button>
          </form>

          {matched ? (
            <div className="luxury-card" style={{ padding: 28 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 22 }}>
                <div>
                  <span className="eyebrow">ORDER NUMBER</span>
                  <h2 className="mono" style={{ fontSize: '1.5rem', margin: 0 }}>{matched.orderNumber}</h2>
                  <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                    Courier Ref: <span className="mono">{matched.trackingCode}</span>
                  </div>
                </div>
                <span className="badge badge-gold" style={{ height: 'fit-content' }}>{matched.status}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {(matched.timeline || []).map((step, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: 14,
                      borderRadius: 'var(--radius-sm)',
                      background: step.done ? 'var(--bg-cream)' : 'var(--bg-white)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <CheckCircle2 size={20} color={step.done ? 'var(--status-success)' : 'var(--ink-muted)'} />
                      <strong style={{ color: step.done ? 'var(--ink-primary)' : 'var(--ink-muted)' }}>{step.step}</strong>
                    </div>
                    <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>{step.date}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="luxury-card" style={{ padding: 36, textAlign: 'center' }}>
              <p style={{ margin: 0 }}>Enter a valid order number like <strong className="mono">RSG-2026-8904</strong> or <strong className="mono">RSG-2026-8841</strong> to inspect real-time dispatch milestones.</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  )
}
