import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Eye, Heart, ShoppingBag, Star, X } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatINR, formatWeight } from '../utils/formatters'
import './ProductCard.css'

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore()
  const [quickOpen, setQuickOpen] = useState(false)
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || 'Standard')
  const saved = isInWishlist(product.id)

  return (
    <>
      <article className="rsg-card">
        <div className="rsg-card-media">
          <Link to={`/product/${product.slug}`}>
            <img
              src={product.images?.[0] || '/images/products/gold-necklace-1.jpg'}
              alt={product.name}
              loading="lazy"
            />
          </Link>

          <span className="rsg-card-tag">
            {product.isBridal ? 'Bridal' : product.metal}
          </span>

          <button
            type="button"
            className={`rsg-card-wish ${saved ? 'saved' : ''}`}
            onClick={() => toggleWishlist(product)}
            aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
          </button>

          <button
            type="button"
            className="rsg-card-quick"
            onClick={() => setQuickOpen(true)}
          >
            <Eye size={14} /> Quick View
          </button>
        </div>

        <div className="rsg-card-body">
          <div className="rsg-card-meta">
            <span>{product.category}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
              <Star size={12} fill="var(--gold-primary)" color="var(--gold-primary)" />
              {product.rating?.toFixed(1) || '4.9'}
            </span>
          </div>

          <Link to={`/product/${product.slug}`}>
            <h3 className="rsg-card-title">{product.name}</h3>
          </Link>

          <span className="rsg-card-purity">
            {product.purity} · {formatWeight(product.grossWeight)}
          </span>

          <div className="rsg-card-price-row">
            <span className="rsg-card-price">{formatINR(product.price)}</span>
            {product.compareAtPrice > product.price && (
              <span className="rsg-card-compare">{formatINR(product.compareAtPrice)}</span>
            )}
          </div>

          <div className="rsg-card-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => addToCart(product, 1)}
              disabled={product.stock <= 0}
            >
              <ShoppingBag size={14} />
              {product.stock > 0 ? 'Add to Bag' : 'Sold Out'}
            </button>
            <Link to={`/product/${product.slug}`} className="btn btn-ghost btn-sm">
              Details
            </Link>
          </div>
        </div>
      </article>

      {quickOpen && (
        <div className="rsg-modal-backdrop" onClick={() => setQuickOpen(false)}>
          <div className="rsg-quickview-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="rsg-quickview-close"
              onClick={() => setQuickOpen(false)}
              aria-label="Close quick view"
            >
              <X size={16} />
            </button>

            <div style={{ background: 'var(--bg-alabaster)' }}>
              <img
                src={product.images?.[0]}
                alt={product.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover', minHeight: 340 }}
              />
            </div>

            <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span className="eyebrow" style={{ marginBottom: 0 }}>
                {product.metal} · {product.category}
              </span>
              <h2 style={{ fontSize: '1.75rem', margin: 0 }}>{product.name}</h2>
              <div style={{ fontSize: '1.35rem', fontWeight: 700 }}>{formatINR(product.price)}</div>
              <p style={{ fontSize: '0.88rem', marginBottom: 4 }}>{product.description}</p>

              <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                SKU: {product.sku} · {product.hallmarkCode}
              </div>

              {product.sizes?.length > 0 && (
                <div>
                  <label className="form-label" style={{ display: 'block', marginBottom: 6 }}>
                    Select Size
                  </label>
                  <select
                    className="form-select"
                    value={selectedSize}
                    onChange={(e) => setSelectedSize(e.target.value)}
                  >
                    {product.sizes.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              )}

              <div style={{ display: 'flex', gap: 10, marginTop: 'auto', paddingTop: 10 }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                  onClick={() => {
                    addToCart(product, 1, selectedSize)
                    setQuickOpen(false)
                  }}
                >
                  Add to Bag
                </button>
                <Link
                  to={`/product/${product.slug}`}
                  className="btn btn-outline"
                  onClick={() => setQuickOpen(false)}
                >
                  Full Specs
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
