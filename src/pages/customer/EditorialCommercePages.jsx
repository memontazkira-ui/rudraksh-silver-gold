import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Copy, Gift, Sparkles, Tag } from 'lucide-react'
import Layout from '../../components/Layout'
import PageBanner from '../../components/PageBanner'
import { BLOG_POSTS, OFFERS_LIST } from '../../data/editorialData'
import { useStore } from '../../context/StoreContext'
import { formatINR } from '../../utils/formatters'

export function BlogPage() {
  return (
    <Layout>
      <PageBanner
        eyebrow="THE RUDRAKSH JOURNAL"
        title="Stories Of Craft, Purity & Heritage"
        subtitle="Gemology deep-dives, bridal trousseau guides, and hallmark education from our master specialists."
        breadcrumb={[{ label: 'Blog' }]}
      />
      <section className="section-pad-sm">
        <div className="container grid-2">
          {BLOG_POSTS.map((post) => (
            <Link key={post.id} to={`/blog/${post.slug}`} className="luxury-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <img src={post.image} alt={post.title} style={{ width: '100%', height: 260, objectFit: 'cover' }} />
              <div style={{ padding: 24, flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--gold-deep)', fontWeight: 600 }}>
                  <span>{post.category}</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 style={{ fontSize: '1.55rem' }}>{post.title}</h2>
                <p style={{ marginBottom: 'auto' }}>{post.excerpt}</p>
                <div style={{ paddingTop: 12, fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                  {post.date} · {post.author}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  )
}

export function BlogDetailsPage() {
  const { slug } = useParams()
  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0]

  return (
    <Layout>
      <PageBanner
        eyebrow={post.category}
        title={post.title}
        subtitle={`${post.date} · ${post.author} · ${post.readTime}`}
        breadcrumb={[{ label: 'Blog', to: '/blog' }, { label: post.category }]}
      />
      <section className="section-pad-sm">
        <div className="container" style={{ maxWidth: 840 }}>
          <img
            src={post.image}
            alt={post.title}
            style={{ width: '100%', maxHeight: 420, objectFit: 'cover', borderRadius: 'var(--radius-lg)', marginBottom: 28, border: '1px solid var(--border-hairline)' }}
          />
          <div className="luxury-card" style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 16 }}>
            {post.content.map((para, idx) => (
              <p key={idx} style={{ fontSize: '1.04rem', lineHeight: 1.8, margin: 0 }}>{para}</p>
            ))}
          </div>
          <div style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <Link to="/blog" className="btn btn-outline">← Back To Journal</Link>
            <Link to="/jewellery" className="btn btn-primary">Explore Featured Jewellery</Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export function GiftCardsPage() {
  const { issueGiftCard, giftCards } = useStore()
  const [amount, setAmount] = useState(10000)
  const [recipientName, setRecipientName] = useState('')
  const [recipientEmail, setRecipientEmail] = useState('')
  const [message, setMessage] = useState('Wishing you timeless brilliance and joy.')
  const [latestCard, setLatestCard] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!recipientName.trim() || !recipientEmail.trim()) return
    const card = issueGiftCard({ amount, recipientName, recipientEmail, message })
    setLatestCard(card)
    setRecipientName('')
    setRecipientEmail('')
  }

  return (
    <Layout>
      <PageBanner
        eyebrow="BESPOKE GIFTING"
        title="RUDRAKSH E-Gift Cards"
        subtitle="Present the freedom to choose from BIS hallmarked 22K gold and IGI-certified diamond jewellery."
        breadcrumb={[{ label: 'Gift Cards' }]}
      />
      <section className="section-pad-sm">
        <div className="container grid-2" style={{ gap: 28, alignItems: 'start' }}>
          <form onSubmit={handleSubmit} className="luxury-card" style={{ padding: 28 }}>
            <h3 style={{ marginBottom: 16 }}>Personalise Digital Gift Card</h3>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
              {[2500, 5000, 10000, 25000, 50000].map((val) => (
                <button
                  key={val}
                  type="button"
                  className={`btn btn-sm ${amount === val ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => setAmount(val)}
                >
                  {formatINR(val)}
                </button>
              ))}
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Recipient Name *</label>
                <input className="form-input" required value={recipientName} onChange={(e) => setRecipientName(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Recipient Email *</label>
                <input className="form-input" type="email" required value={recipientEmail} onChange={(e) => setRecipientEmail(e.target.value)} />
              </div>
              <div className="form-group full">
                <label className="form-label">Personal Blessing / Message</label>
                <textarea className="form-textarea" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ marginTop: 18 }}>
              <Gift size={15} /> Issue Gift Card ({formatINR(amount)})
            </button>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div
              className="luxury-card"
              style={{
                padding: 28,
                background: 'linear-gradient(135deg, #1F1A17 0%, #3A2E24 100%)',
                color: '#FAF7F2',
              }}
            >
              <span className="eyebrow" style={{ color: 'var(--gold-bright)' }}>RUDRAKSH SILVER &amp; GOLD</span>
              <h2 style={{ color: '#fff', fontSize: '2.2rem', marginBottom: 6 }}>{formatINR(amount)}</h2>
              <p style={{ color: 'rgba(250,247,242,0.78)', fontSize: '0.9rem' }}>{message}</p>
              <div className="mono" style={{ fontSize: '0.82rem', color: 'var(--gold-bright)' }}>
                {latestCard ? `CODE: ${latestCard.code}` : 'VALID ONLINE & AT ALL 4 BOUTIQUES · 36 MONTHS'}
              </div>
            </div>

            {giftCards.length > 0 && (
              <div className="luxury-card" style={{ padding: 20 }}>
                <h4 style={{ marginBottom: 10 }}>Recently Issued Cards</h4>
                {giftCards.map((c) => (
                  <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-hairline)', fontSize: '0.86rem' }}>
                    <span>{c.recipientName} (<span className="mono">{c.code}</span>)</span>
                    <strong>{formatINR(c.amount)}</strong>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  )
}

export function OffersPage() {
  const { coupons, notify } = useStore()
  const activeCoupons = coupons.filter((c) => c.active)

  const copyCode = (code) => {
    navigator.clipboard?.writeText(code).catch(() => {})
    notify(`Privilege code ${code} copied! Apply it in your Shopping Bag.`)
  }

  return (
    <Layout>
      <PageBanner
        eyebrow="SEASONAL PRIVILEGES"
        title="Exclusive Offers & Promotions"
        subtitle="Festive making-charge privileges, bridal suite benefits, and certified diamond offers."
        breadcrumb={[{ label: 'Offers' }]}
      />
      <section className="section-pad-sm">
        <div className="container">
          <div className="grid-3" style={{ marginBottom: 42 }}>
            {OFFERS_LIST.map((offer) => (
              <div key={offer.id} className="luxury-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <img src={offer.image} alt={offer.title} style={{ width: '100%', height: 210, objectFit: 'cover' }} />
                <div style={{ padding: 22, flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <span className="badge badge-gold" style={{ width: 'fit-content' }}><Sparkles size={12} /> {offer.badge}</span>
                  <h3 style={{ fontSize: '1.35rem' }}>{offer.title}</h3>
                  <p style={{ fontSize: '0.88rem', marginBottom: 'auto' }}>{offer.details}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--border-hairline)' }}>
                    <span className="mono" style={{ fontWeight: 700, color: 'var(--gold-deep)' }}>{offer.code}</span>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => copyCode(offer.code)}>
                      <Copy size={13} /> Copy Code
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="luxury-card" style={{ padding: 26 }}>
            <h3 style={{ marginBottom: 14 }}><Tag size={18} style={{ verticalAlign: 'middle', marginRight: 8 }} /> All Active Checkout Codes</h3>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr><th>Code</th><th>Privilege</th><th>Min Order</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {activeCoupons.map((c) => (
                    <tr key={c.id}>
                      <td><strong className="mono">{c.code}</strong></td>
                      <td>{c.description}</td>
                      <td>{formatINR(c.minOrder)}</td>
                      <td>
                        <button type="button" className="btn btn-ghost btn-sm" onClick={() => copyCode(c.code)}>Copy</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
