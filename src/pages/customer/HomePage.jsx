import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Award, Calendar, ChevronLeft, ChevronRight, RefreshCw, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import Layout from '../../components/Layout'
import ProductCard from '../../components/ProductCard'
import { BLOG_POSTS } from '../../data/editorialData'
import { useStore } from '../../context/StoreContext'
import './HomePage.css'

const SUBCATEGORY_CARDS = [
  { name: 'Necklace', image: '/images/products/gold-necklace-1.jpg', to: '/category/necklaces' },
  { name: 'Pendant & Chain', image: '/images/products/diamond-Chain-and-Pendant-1.jpg', to: '/category/pendants' },
  { name: 'Ring', image: '/images/products/diamond-Ring-1.jpg', to: '/category/rings' },
  { name: 'Earring', image: '/images/products/gold-Earring-1.jpg', to: '/category/earrings' },
  { name: 'Bracelet', image: '/images/products/diamond-Bracelet-1.jpg', to: '/category/bracelets' },
  { name: 'Anklet (Gold)', image: '/images/products/gold-Anklet-1.jpg', to: '/collections/gold?sub=Anklet' },
]

export default function HomePage() {
  const { banners, categories, products, notify } = useStore()
  const activeBanners = banners.filter((b) => b.active)
  const [slideIdx, setSlideIdx] = useState(0)
  const [newsletterEmail, setNewsletterEmail] = useState('')

  useEffect(() => {
    if (activeBanners.length <= 1) return undefined
    const timer = setInterval(() => {
      setSlideIdx((i) => (i + 1) % activeBanners.length)
    }, 5200)
    return () => clearInterval(timer)
  }, [activeBanners.length])

  const currentBanner = activeBanners[slideIdx] || banners[0]

  return (
    <Layout>
      {/* Hero Campaign Slideshow */}
      {currentBanner && (
        <section className="rsg-hero">
          <img
            key={currentBanner.id}
            src={currentBanner.image}
            alt={currentBanner.title}
            className="rsg-hero-bg"
          />
          <div className="rsg-hero-scrim" />

          <div className="container">
            <motion.div
              key={currentBanner.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="rsg-hero-content"
            >
              <span className="eyebrow" style={{ color: 'var(--gold-bright)' }}>
                {currentBanner.eyebrow}
              </span>
              <h1>{currentBanner.title}</h1>
              <p>{currentBanner.subtitle}</p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to={currentBanner.ctaLink} className="btn btn-primary">
                  {currentBanner.ctaLabel}
                </Link>
                <Link to="/jewellery" className="btn btn-ghost">
                  Explore All Jewellery
                </Link>
              </div>
            </motion.div>
          </div>

          {activeBanners.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => setSlideIdx((i) => (i - 1 + activeBanners.length) % activeBanners.length)}
                style={{
                  position: 'absolute',
                  left: 16,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 3,
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  border: '1px solid rgba(255,255,255,0.45)',
                  background: 'rgba(31,26,23,0.45)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => setSlideIdx((i) => (i + 1) % activeBanners.length)}
                style={{
                  position: 'absolute',
                  right: 16,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 3,
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  border: '1px solid rgba(255,255,255,0.45)',
                  background: 'rgba(31,26,23,0.45)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronRight size={18} />
              </button>
              <div className="rsg-hero-dots">
                {activeBanners.map((b, idx) => (
                  <button
                    key={b.id}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    className={idx === slideIdx ? 'active' : ''}
                    onClick={() => setSlideIdx(idx)}
                  />
                ))}
              </div>
            </>
          )}
        </section>
      )}

      {/* Trust Strip */}
      <section className="rsg-trust-strip">
        <div className="container rsg-trust-grid">
          <div className="rsg-trust-item">
            <div className="rsg-trust-icon"><Award size={20} /></div>
            <div>
              <strong style={{ fontSize: '0.9rem' }}>BIS 916 HUID Purity</strong>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>Laser-verified hallmark</div>
            </div>
          </div>
          <div className="rsg-trust-item">
            <div className="rsg-trust-icon"><Truck size={20} /></div>
            <div>
              <strong style={{ fontSize: '0.9rem' }}>Insured Dispatch</strong>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>Free over ₹15,000</div>
            </div>
          </div>
          <div className="rsg-trust-item">
            <div className="rsg-trust-icon"><RefreshCw size={20} /></div>
            <div>
              <strong style={{ fontSize: '0.9rem' }}>Lifetime Exchange</strong>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>100% prevailing gold rate</div>
            </div>
          </div>
          <div className="rsg-trust-item">
            <div className="rsg-trust-icon"><ShieldCheck size={20} /></div>
            <div>
              <strong style={{ fontSize: '0.9rem' }}>Transparent Billing</strong>
              <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>Detailed weight breakup</div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop By 2 Main Categories: Gold & Diamond with Subcategories */}
      <section className="section-pad">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">TWO SIGNATURE CATEGORIES</span>
            <h2>Shop Gold &amp; Diamond Jewellery</h2>
            <p>Explore our two exclusive collections—Gold and Diamond—each curated by refined silhouette.</p>
          </div>
          <div className="grid-2" style={{ gap: 28 }}>
            {categories.filter((c) => c.active).map((cat) => (
              <div key={cat.id} className="luxury-card" style={{ overflow: 'hidden' }}>
                <Link to={cat.route} className="rsg-metal-card" style={{ aspectRatio: '16 / 10', borderRadius: 0, border: 'none' }}>
                  <img src={cat.image} alt={`${cat.name} Jewellery`} />
                  <div className="rsg-metal-overlay">
                    <span style={{ fontSize: '0.72rem', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--gold-bright)' }}>
                      {cat.name === 'Gold' ? '22K & 18K BIS Hallmarked' : 'IGI VVS-EF Certified'}
                    </span>
                    <h3>{cat.name} Jewellery</h3>
                    <span style={{ fontSize: '0.84rem' }}>Explore All {cat.name} →</span>
                  </div>
                </Link>
                <div style={{ padding: 20 }}>
                  <div className="form-label" style={{ marginBottom: 10 }}>
                    {cat.name} Subcategories
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {(cat.subcategories || []).map((sub) => (
                      <Link
                        key={sub}
                        to={`${cat.route}?sub=${encodeURIComponent(sub)}`}
                        className="btn btn-ghost btn-sm"
                      >
                        {sub}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop By Subcategory */}
      <section className="section-pad" style={{ background: 'var(--bg-alabaster)' }}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">FINE SILHOUETTES</span>
            <h2>Shop By Subcategory</h2>
            <p>Necklace, Pendant &amp; Chain, Ring, Earring, Bracelet, and Gold Anklets.</p>
          </div>
          <div className="rsg-cat-strip">
            {SUBCATEGORY_CARDS.map((sub) => (
              <Link key={sub.name} to={sub.to} className="rsg-cat-pill">
                <img src={sub.image} alt={sub.name} loading="lazy" />
                <span>{sub.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Gold Creations */}
      <section className="section-pad">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">22K BIS HALLMARKED</span>
            <h2>Signature Gold Jewellery</h2>
            <p>Most adored 22K gold designs from our Mumbai, Delhi, Bengaluru, and Jaipur ateliers.</p>
          </div>
          <div className="grid-4">
            {products.filter((p) => p.metal === 'Gold').slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 34 }}>
            <Link to="/collections/gold" className="btn btn-outline">
              View All Gold Jewellery
            </Link>
          </div>
        </div>
      </section>

      {/* Editorial Heritage Banner */}
      <section className="section-pad" style={{ background: 'var(--bg-white)', borderTop: '1px solid var(--border-hairline)', borderBottom: '1px solid var(--border-hairline)' }}>
        <div className="container rsg-editorial-split">
          <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-hairline)' }}>
            <img src="/images/banners/banner-emerald-bridal.png" alt="Rudraksh Gold & Diamond Heritage" />
          </div>
          <div>
            <span className="eyebrow">THE RUDRAKSH HERITAGE</span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.4vw, 2.7rem)', marginBottom: 16 }}>
              Crafted For Generations. Blessed With Purity.
            </h2>
            <p>
              Inspired by centuries of Indian temple goldsmithing and modern architectural poise, every RUDRAKSH SILVER &amp; GOLD creation is individually assayed, BIS HUID stamped, and delivered with lifelong craftsmanship care.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
              <Link to="/jewellery" className="btn btn-primary">
                Explore All Jewellery
              </Link>
              <Link to="/book-appointment" className="btn btn-outline">
                <Calendar size={15} /> Book Private Salon
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Diamond Creations */}
      <section className="section-pad">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">IGI VVS-EF CERTIFIED</span>
            <h2>Signature Diamond Jewellery</h2>
            <p>Precision-cut natural diamonds set in 18K gold for timeless brilliance.</p>
          </div>
          <div className="grid-4">
            {products.filter((p) => p.metal === 'Diamond').slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 34 }}>
            <Link to="/collections/diamond" className="btn btn-outline">
              View All Diamond Jewellery
            </Link>
          </div>
        </div>
      </section>

      {/* Journal Preview & Privilege Newsletter */}
      <section className="section-pad" style={{ background: 'var(--bg-alabaster)' }}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">THE RUDRAKSH JOURNAL</span>
            <h2>Stories Of Craft &amp; Gemology</h2>
          </div>
          <div className="grid-3">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <Link key={post.id} to={`/blog/${post.slug}`} className="luxury-card" style={{ overflow: 'hidden' }}>
                <img src={post.image} alt={post.title} style={{ width: '100%', height: 210, objectFit: 'cover' }} />
                <div style={{ padding: 20 }}>
                  <span className="eyebrow">{post.category}</span>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: 8 }}>{post.title}</h3>
                  <p style={{ fontSize: '0.88rem', marginBottom: 10 }}>{post.excerpt}</p>
                  <span style={{ fontSize: '0.82rem', color: 'var(--gold-deep)', fontWeight: 600 }}>Read Article →</span>
                </div>
              </Link>
            ))}
          </div>

          <div
            className="luxury-card"
            style={{
              marginTop: 52,
              padding: '38px 28px',
              textAlign: 'center',
              background: 'linear-gradient(135deg, #fff 0%, #FAF3E6 100%)',
            }}
          >
            <span className="eyebrow"><Sparkles size={12} style={{ verticalAlign: 'middle' }} /> PRIVATE PRIVILEGE LIST</span>
            <h2 style={{ fontSize: '2rem' }}>Receive Gold Rate Alerts &amp; Vault Previews</h2>
            <p style={{ maxWidth: 520, margin: '0 auto 20px' }}>
              Join discerning patrons for private bridal trunk invitations and ₹500–₹15,000 festive codes.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (!newsletterEmail.trim()) return
                notify('Thank you! You are subscribed to RUDRAKSH private previews.')
                setNewsletterEmail('')
              }}
              style={{ display: 'flex', justifyContent: 'center', gap: 10, maxWidth: 460, margin: '0 auto', flexWrap: 'wrap' }}
            >
              <input
                type="email"
                required
                className="form-input"
                style={{ flex: 1, minWidth: 220 }}
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  )
}
