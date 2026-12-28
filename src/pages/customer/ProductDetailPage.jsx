import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Award, Check, Heart, Ruler, ShieldCheck, ShoppingBag, Star, Truck } from 'lucide-react'
import Layout from '../../components/Layout'
import ProductCard from '../../components/ProductCard'
import { useStore } from '../../context/StoreContext'
import { calculatePriceBreakup, formatINR, formatWeight } from '../../utils/formatters'

export default function ProductDetailPage() {
  const { slug } = useParams()
  return <ProductDetailInner key={slug} slug={slug} />
}

function ProductDetailInner({ slug }) {
  const navigate = useNavigate()
  const { products, addToCart, toggleWishlist, isInWishlist } = useStore()

  const product = products.find((p) => p.slug === slug) || products[0]
  const [activeImage, setActiveImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || 'Standard')
  const [qty, setQty] = useState(1)

  if (!product) {
    return (
      <Layout>
        <div className="container section-pad" style={{ textAlign: 'center' }}>
          <h2>Creation Not Found</h2>
          <Link to="/jewellery" className="btn btn-primary">Return to Catalog</Link>
        </div>
      </Layout>
    )
  }

  const gallery = product.images?.length ? product.images : ['/images/products/gold-necklace-1.jpg']
  const breakup = calculatePriceBreakup(product)
  const saved = isInWishlist(product.id)
  const related = products.filter((p) => p.id !== product.id && (p.category === product.category || p.metal === product.metal)).slice(0, 4)

  return (
    <Layout>
      <section className="section-pad-sm">
        <div className="container">
          <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', marginBottom: 20 }}>
            <Link to="/">Home</Link> / <Link to="/jewellery">All Jewellery</Link> /{' '}
            <strong style={{ color: 'var(--gold-deep)' }}>{product.name}</strong>
          </div>

          <div className="grid-2" style={{ gap: 42, alignItems: 'start' }}>
            {/* Gallery */}
            <div>
              <div className="luxury-card" style={{ overflow: 'hidden', aspectRatio: '1 / 1', marginBottom: 14 }}>
                <img
                  src={gallery[activeImage] || gallery[0]}
                  alt={product.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                {gallery.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    style={{
                      width: 82,
                      height: 82,
                      padding: 0,
                      borderRadius: 'var(--radius-sm)',
                      overflow: 'hidden',
                      border: idx === activeImage ? '2px solid var(--gold-deep)' : '1px solid var(--border-hairline)',
                      background: 'var(--bg-white)',
                    }}
                  >
                    <img src={img} alt={`${product.name} view ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Information & Price Breakup */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <span className="badge badge-gold">{product.metal} · {product.category}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.86rem' }}>
                  <Star size={14} fill="var(--gold-primary)" color="var(--gold-primary)" />
                  <strong>{product.rating}</strong> ({product.reviewCount} reviews)
                </span>
              </div>

              <h1 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.7rem)', margin: 0 }}>{product.name}</h1>

              <div className="mono" style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                SKU: {product.sku} · Certification: {product.hallmarkCode}
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                <span style={{ fontSize: '1.9rem', fontWeight: 700 }}>{formatINR(product.price)}</span>
                {product.compareAtPrice > product.price && (
                  <span style={{ textDecoration: 'line-through', color: 'var(--ink-muted)', fontSize: '1.05rem' }}>
                    {formatINR(product.compareAtPrice)}
                  </span>
                )}
                <span className="badge badge-success">Incl. 3% GST</span>
              </div>

              <p style={{ margin: 0 }}>{product.description}</p>

              {/* Size & Qty */}
              <div className="form-grid" style={{ alignItems: 'end' }}>
                <div className="form-group">
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <label className="form-label">Select Size / Length</label>
                    <Link to="/size-guide" style={{ fontSize: '0.76rem', color: 'var(--gold-deep)' }}>
                      <Ruler size={12} style={{ verticalAlign: 'middle' }} /> Size Guide
                    </Link>
                  </div>
                  <select className="form-select" value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)}>
                    {(product.sizes || ['Standard']).map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Quantity ({product.stock} in vault)</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                    <strong style={{ minWidth: 24, textAlign: 'center' }}>{qty}</strong>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))}>+</button>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 6 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ flex: 1, minWidth: 180 }}
                  disabled={product.stock <= 0}
                  onClick={() => addToCart(product, qty, selectedSize)}
                >
                  <ShoppingBag size={16} /> {product.stock > 0 ? 'Add To Shopping Bag' : 'Out Of Stock'}
                </button>
                <button
                  type="button"
                  className="btn btn-dark"
                  disabled={product.stock <= 0}
                  onClick={() => {
                    addToCart(product, qty, selectedSize)
                    navigate('/checkout')
                  }}
                >
                  Buy Now
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => toggleWishlist(product)}
                >
                  <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
                </button>
              </div>

              {/* Specifications & Transparent Price Breakup */}
              <div className="luxury-card" style={{ padding: 20, marginTop: 8 }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: 12 }}>Specifications &amp; Price Transparency</h3>
                <div className="grid-2" style={{ gap: 10, fontSize: '0.88rem', marginBottom: 14 }}>
                  <div><strong>Purity:</strong> {product.purity}</div>
                  <div><strong>Gross Weight:</strong> {formatWeight(product.grossWeight)}</div>
                  <div><strong>Net Weight:</strong> {formatWeight(product.netWeight)}</div>
                  <div><strong>Stone Weight:</strong> {formatWeight(product.stoneWeight)}</div>
                </div>
                <div style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.88rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Precious Metal Value</span>
                    <span>{formatINR(breakup.metalValue)}</span>
                  </div>
                  {breakup.stoneValue > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Diamond / Gemstone Value</span>
                      <span>{formatINR(breakup.stoneValue)}</span>
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Artisan Making Charges</span>
                    <span>{formatINR(breakup.makingCharges)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>GST (3%)</span>
                    <span>{formatINR(breakup.gst)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: 8, borderTop: '1px solid var(--border-hairline)', fontWeight: 700 }}>
                    <span>Grand Total</span>
                    <span>{formatINR(product.price)}</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Award size={15} color="var(--gold-deep)" /> Certified Authenticity</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Truck size={15} color="var(--gold-deep)" /> Insured 48h Dispatch</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><Check size={15} color="var(--gold-deep)" /> 15-Day Returns</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}><ShieldCheck size={15} color="var(--gold-deep)" /> Lifetime Exchange</span>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div style={{ marginTop: 64 }}>
              <div className="section-header" style={{ marginBottom: 28 }}>
                <span className="eyebrow">COMPLETE THE ENSEMBLE</span>
                <h2>Curated Pairings</h2>
              </div>
              <div className="grid-4">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  )
}
