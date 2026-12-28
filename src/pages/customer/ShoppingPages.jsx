import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { CheckCircle2, Heart, Lock, Printer, ShieldCheck, ShoppingBag, Tag, Trash2, Truck } from 'lucide-react'
import Layout from '../../components/Layout'
import PageBanner from '../../components/PageBanner'
import ProductCard from '../../components/ProductCard'
import { useStore } from '../../context/StoreContext'
import { formatDate, formatINR } from '../../utils/formatters'
import { validateRequired } from '../../utils/validators'

export function WishlistPage() {
  const { wishlist, addToCart, toggleWishlist } = useStore()

  return (
    <Layout>
      <PageBanner
        eyebrow="SAVED TREASURES"
        title="My Wishlist"
        subtitle="Curate your future heirlooms and move them directly to your shopping bag whenever you are ready."
        breadcrumb={[{ label: 'Wishlist' }]}
      />
      <section className="section-pad-sm">
        <div className="container">
          {wishlist.length === 0 ? (
            <div className="luxury-card" style={{ padding: 52, textAlign: 'center' }}>
              <Heart size={38} color="var(--gold-primary)" style={{ margin: '0 auto 14px' }} />
              <h2>Your Wishlist Is Empty</h2>
              <p>Tap the heart icon on any gold or diamond creation to save it here.</p>
              <Link to="/jewellery" className="btn btn-primary">Explore All Jewellery</Link>
            </div>
          ) : (
            <>
              <div className="grid-4">
                {wishlist.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <div style={{ marginTop: 28, display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => wishlist.forEach((p) => addToCart(p, 1))}
                >
                  Move All To Shopping Bag
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => wishlist.forEach((p) => toggleWishlist(p))}
                >
                  Clear Wishlist
                </button>
              </div>
            </>
          )}
        </div>
      </section>
    </Layout>
  )
}

export function CartPage() {
  const { cart, cartSubtotal, settings, updateCartQuantity, removeFromCart, validateCoupon } = useStore()
  const [couponInput, setCouponInput] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [couponMessage, setCouponMessage] = useState('')

  const shippingFee = cartSubtotal === 0 || cartSubtotal >= settings.freeShippingThreshold ? 0 : 450
  const discount = appliedCoupon ? appliedCoupon.discount : 0
  const total = Math.max(0, cartSubtotal - discount + shippingFee)

  const handleApplyCoupon = (e) => {
    e.preventDefault()
    const result = validateCoupon(couponInput, cartSubtotal)
    setCouponMessage(result.message)
    setAppliedCoupon(result.valid ? { code: couponInput.toUpperCase(), discount: result.discount } : null)
  }

  return (
    <Layout>
      <PageBanner
        eyebrow="YOUR SELECTION"
        title="Shopping Bag"
        subtitle="Complimentary insured courier delivery on orders above ₹15,000."
        breadcrumb={[{ label: 'Shopping Bag' }]}
      />
      <section className="section-pad-sm">
        <div className="container">
          {cart.length === 0 ? (
            <div className="luxury-card" style={{ padding: 52, textAlign: 'center' }}>
              <ShoppingBag size={38} color="var(--gold-primary)" style={{ margin: '0 auto 14px' }} />
              <h2>Your Shopping Bag Is Empty</h2>
              <p>Discover hallmarked 22K gold and IGI-certified diamond creations.</p>
              <Link to="/jewellery" className="btn btn-primary">Continue Shopping</Link>
            </div>
          ) : (
            <div className="grid-2" style={{ gridTemplateColumns: '1.5fr 1fr', gap: 28, alignItems: 'start' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {cart.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}`}
                    className="luxury-card"
                    style={{ padding: 18, display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: 96, height: 96, objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
                    />
                    <div style={{ flex: 1, minWidth: 180 }}>
                      <span className="eyebrow" style={{ marginBottom: 2 }}>{item.metal} · Size {item.size}</span>
                      <Link to={`/product/${item.slug}`}>
                        <h3 style={{ fontSize: '1.2rem', margin: '0 0 4px' }}>{item.name}</h3>
                      </Link>
                      <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>{item.sku}</div>
                      <div style={{ fontWeight: 700, marginTop: 6 }}>{formatINR(item.price)}</div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => updateCartQuantity(item.productId, item.size, -1)}>−</button>
                      <strong>{item.quantity}</strong>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => updateCartQuantity(item.productId, item.size, 1)}>+</button>
                    </div>

                    <div style={{ textAlign: 'right', minWidth: 105 }}>
                      <div style={{ fontWeight: 700 }}>{formatINR(item.price * item.quantity)}</div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.size)}
                        style={{ background: 'none', border: 'none', color: 'var(--status-danger)', fontSize: '0.78rem', marginTop: 6, display: 'inline-flex', alignItems: 'center', gap: 4 }}
                      >
                        <Trash2 size={13} /> Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="luxury-card" style={{ padding: 24 }}>
                <h3 style={{ fontSize: '1.45rem', marginBottom: 16 }}>Order Summary</h3>

                <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Privilege code (e.g. RUDRAKSH10)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                  />
                  <button type="submit" className="btn btn-outline btn-sm">Apply</button>
                </form>
                {couponMessage && (
                  <p style={{ fontSize: '0.8rem', color: appliedCoupon ? 'var(--status-success)' : 'var(--status-danger)', marginBottom: 14 }}>
                    <Tag size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                    {couponMessage}
                  </p>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.92rem', borderTop: '1px solid var(--border-hairline)', paddingTop: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Subtotal (Incl. 3% GST)</span>
                    <span>{formatINR(cartSubtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--status-success)' }}>
                      <span>Privilege Savings ({appliedCoupon.code})</span>
                      <span>−{formatINR(discount)}</span>
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Insured Armoured Shipping</span>
                    <span>{shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 12, borderTop: '1px solid var(--border-hairline)', fontSize: '1.15rem', fontWeight: 700 }}>
                    <span>Payable Total</span>
                    <span>{formatINR(total)}</span>
                  </div>
                </div>

                <Link
                  to="/checkout"
                  state={{ couponCode: appliedCoupon?.code || '' }}
                  className="btn btn-primary"
                  style={{ width: '100%', marginTop: 20 }}
                >
                  Proceed To Secure Checkout
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  )
}

export function CheckoutPage() {
  const navigate = useNavigate()
  const { cart, cartSubtotal, settings, customerUser, validateCoupon, placeOrder } = useStore()

  const [form, setForm] = useState({
    customerName: customerUser?.name || '',
    customerEmail: customerUser?.email || '',
    customerPhone: customerUser?.phone || '',
    line1: customerUser?.addresses?.[0]?.line1 || '',
    city: customerUser?.addresses?.[0]?.city || '',
    state: customerUser?.addresses?.[0]?.state || '',
    pincode: customerUser?.addresses?.[0]?.pincode || '',
    paymentMethod: 'UPI / Razorpay Escrow',
    couponCode: '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const couponCheck = form.couponCode ? validateCoupon(form.couponCode, cartSubtotal) : { valid: false, discount: 0 }
  const shippingFee = cartSubtotal >= settings.freeShippingThreshold ? 0 : 450
  const grandTotal = Math.max(0, cartSubtotal - couponCheck.discount + shippingFee)

  if (cart.length === 0) {
    return (
      <Layout>
        <div className="container section-pad" style={{ textAlign: 'center' }}>
          <h2>Your Bag Is Empty</h2>
          <p>Add an ornament to your bag before proceeding to checkout.</p>
          <Link to="/jewellery" className="btn btn-primary">Browse Jewellery</Link>
        </div>
      </Layout>
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validation = validateRequired({
      customerName: { value: form.customerName, label: 'Full Name' },
      customerEmail: { value: form.customerEmail, label: 'Email', type: 'email' },
      customerPhone: { value: form.customerPhone, label: 'Mobile Number', type: 'phone' },
      line1: { value: form.line1, label: 'Street Address' },
      city: { value: form.city, label: 'City' },
      state: { value: form.state, label: 'State' },
      pincode: { value: form.pincode, label: 'PIN Code', type: 'pincode' },
    })
    if (Object.keys(validation).length > 0) {
      setErrors(validation)
      return
    }
    setSubmitting(true)
    try {
      const order = await placeOrder({
        customerName: form.customerName,
        customerEmail: form.customerEmail,
        customerPhone: form.customerPhone,
        paymentMethod: form.paymentMethod,
        couponCode: form.couponCode,
        shippingAddress: {
          line1: form.line1,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
        },
      })
      navigate(`/order-confirmation/${order.id}`)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Layout>
      <PageBanner
        eyebrow="SECURE ENCRYPTED CHECKOUT"
        title="Delivery & Payment"
        subtitle="All deliveries are 100% transit-insured and require recipient OTP verification."
        breadcrumb={[{ label: 'Shopping Bag', to: '/cart' }, { label: 'Checkout' }]}
      />
      <section className="section-pad-sm">
        <div className="container">
          <form onSubmit={handleSubmit} className="grid-2" style={{ gridTemplateColumns: '1.45fr 1fr', gap: 28, alignItems: 'start' }}>
            <div className="luxury-card" style={{ padding: 26 }}>
              <h3 style={{ fontSize: '1.45rem', marginBottom: 18 }}>1. Recipient &amp; Insured Delivery Address</h3>
              <div className="form-grid">
                <div className="form-group full">
                  <label className="form-label">Recipient Full Name *</label>
                  <input className="form-input" value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} />
                  {errors.customerName && <span className="form-error">{errors.customerName}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address *</label>
                  <input className="form-input" type="email" value={form.customerEmail} onChange={(e) => setForm({ ...form, customerEmail: e.target.value })} />
                  {errors.customerEmail && <span className="form-error">{errors.customerEmail}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">10-Digit Mobile *</label>
                  <input className="form-input" value={form.customerPhone} onChange={(e) => setForm({ ...form, customerPhone: e.target.value })} />
                  {errors.customerPhone && <span className="form-error">{errors.customerPhone}</span>}
                </div>
                <div className="form-group full">
                  <label className="form-label">House / Flat / Street Address *</label>
                  <input className="form-input" value={form.line1} onChange={(e) => setForm({ ...form, line1: e.target.value })} />
                  {errors.line1 && <span className="form-error">{errors.line1}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">City *</label>
                  <input className="form-input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
                  {errors.city && <span className="form-error">{errors.city}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">State *</label>
                  <input className="form-input" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} />
                  {errors.state && <span className="form-error">{errors.state}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">PIN Code *</label>
                  <input className="form-input" value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} />
                  {errors.pincode && <span className="form-error">{errors.pincode}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Privilege Coupon (Optional)</label>
                  <input className="form-input" placeholder="RUDRAKSH10" value={form.couponCode} onChange={(e) => setForm({ ...form, couponCode: e.target.value })} />
                </div>
              </div>

              <h3 style={{ fontSize: '1.45rem', margin: '26px 0 14px' }}>2. Payment Method</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  'UPI / Razorpay Escrow',
                  'Credit / Debit Card (No-Cost EMI Available)',
                  'NetBanking (RTGS / NEFT for High Value)',
                  'Insured Cash on Delivery (Up to ₹45,000)',
                ].map((method) => (
                  <label
                    key={method}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: 12,
                      borderRadius: 'var(--radius-sm)',
                      border: form.paymentMethod === method ? '1px solid var(--gold-deep)' : '1px solid var(--border-hairline)',
                      background: form.paymentMethod === method ? 'var(--bg-cream)' : '#fff',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={form.paymentMethod === method}
                      onChange={() => setForm({ ...form, paymentMethod: method })}
                    />
                    <span>{method}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="luxury-card" style={{ padding: 24 }}>
              <h3 style={{ fontSize: '1.45rem', marginBottom: 14 }}>Order Vault Summary</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 }}>
                {cart.map((item) => (
                  <div key={`${item.productId}-${item.size}`} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', gap: 10 }}>
                    <span>{item.name} × {item.quantity} ({item.size})</span>
                    <strong>{formatINR(item.price * item.quantity)}</strong>
                  </div>
                ))}
              </div>
              <div style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Subtotal</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>
                {couponCheck.valid && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--status-success)' }}>
                    <span>Coupon Savings</span>
                    <span>−{formatINR(couponCheck.discount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Insured Shipping</span>
                  <span>{shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 10, borderTop: '1px solid var(--border-hairline)', fontSize: '1.18rem', fontWeight: 700 }}>
                  <span>Total Payable</span>
                  <span>{formatINR(grandTotal)}</span>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 20 }} disabled={submitting}>
                <Lock size={15} /> {submitting ? 'Confirming Order...' : `Confirm & Pay ${formatINR(grandTotal)}`}
              </button>
              <p style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', marginTop: 12, textAlign: 'center', marginBottom: 0 }}>
                <ShieldCheck size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                BIS Hallmark &amp; IGI Certificates packed inside sealed vault box.
              </p>
            </div>
          </form>
        </div>
      </section>
    </Layout>
  )
}

export function OrderConfirmationPage() {
  const { orderId } = useParams()
  const { orders } = useStore()
  const order = orders.find((o) => o.id === orderId || o.orderNumber === orderId) || orders[0]

  return (
    <Layout>
      <section className="section-pad">
        <div className="container" style={{ maxWidth: 820 }}>
          {!order ? (
            <div className="luxury-card" style={{ padding: 48, textAlign: 'center' }}>
              <h2>Order Not Found</h2>
              <Link to="/jewellery" className="btn btn-primary">Return to Storefront</Link>
            </div>
          ) : (
            <div className="luxury-card" style={{ padding: 36 }}>
              <div style={{ textAlign: 'center', marginBottom: 28 }}>
                <CheckCircle2 size={48} color="var(--status-success)" style={{ margin: '0 auto 10px' }} />
                <span className="eyebrow">ORDER CONFIRMED</span>
                <h1 style={{ fontSize: '2.4rem' }}>Thank You, {order.customerName}</h1>
                <p>
                  Order <strong className="mono">{order.orderNumber}</strong> is confirmed and scheduled for BIS Quality &amp; HUID Verification.
                </p>
              </div>

              <div className="grid-2" style={{ background: 'var(--bg-cream)', padding: 20, borderRadius: 'var(--radius-md)', marginBottom: 24 }}>
                <div>
                  <div className="form-label">Tracking ID</div>
                  <div className="mono">{order.trackingCode}</div>
                </div>
                <div>
                  <div className="form-label">Order Date</div>
                  <div>{formatDate(order.createdAt)}</div>
                </div>
                <div>
                  <div className="form-label">Delivery Address</div>
                  <div>{order.shippingAddress?.line1}, {order.shippingAddress?.city} - {order.shippingAddress?.pincode}</div>
                </div>
                <div>
                  <div className="form-label">Payment Method</div>
                  <div>{order.paymentMethod} ({order.paymentStatus})</div>
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <h3 style={{ marginBottom: 12 }}>Items Reserved</h3>
                {order.items?.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border-hairline)' }}>
                    <span>{item.name} ({item.size}) × {item.quantity}</span>
                    <strong>{formatINR(item.price * item.quantity)}</strong>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 12, fontSize: '1.12rem', fontWeight: 700 }}>
                  <span>Total Paid</span>
                  <span>{formatINR(order.total)}</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to={`/track-order/${order.orderNumber}`} className="btn btn-primary">
                  <Truck size={15} /> Track This Order
                </Link>
                <button type="button" className="btn btn-outline" onClick={() => window.print()}>
                  <Printer size={15} /> Print Receipt
                </button>
                <Link to="/jewellery" className="btn btn-ghost">Continue Shopping</Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  )
}
