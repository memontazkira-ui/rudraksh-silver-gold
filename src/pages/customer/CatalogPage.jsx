import { useMemo, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, Search } from 'lucide-react'
import Layout from '../../components/Layout'
import PageBanner from '../../components/PageBanner'
import ProductCard from '../../components/ProductCard'
import { useStore } from '../../context/StoreContext'

export default function CatalogPage(props) {
  const { pathname, search } = useLocation()
  return <CatalogInner key={`${pathname}${search}`} {...props} />
}

function CatalogInner({
  title,
  eyebrow = 'RUDRAKSH FINE JEWELLERY',
  subtitle,
  presetMetal = 'All',
  presetCategory = 'All',
  presetFlag = null,
  isSearchPage = false,
}) {
  const { products, categories } = useStore()
  const [searchParams, setSearchParams] = useSearchParams()
  const urlQuery = searchParams.get('q') || ''
  const urlSub = searchParams.get('sub') || ''

  const [keyword, setKeyword] = useState(urlQuery)
  const [metalFilter, setMetalFilter] = useState(presetMetal)
  const [subcategoryFilter, setSubcategoryFilter] = useState(urlSub || presetCategory)
  const [maxPrice, setMaxPrice] = useState(600000)
  const [sortBy, setSortBy] = useState('featured')

  const activeMetal = presetMetal !== 'All' ? presetMetal : metalFilter
  const activeSubcategory = presetCategory !== 'All' ? presetCategory : subcategoryFilter

  const availableSubcategories = useMemo(() => {
    if (activeMetal === 'Gold' || activeMetal === 'Diamond') {
      const catObj = categories.find((c) => c.name.toLowerCase() === activeMetal.toLowerCase())
      if (catObj?.subcategories?.length) return catObj.subcategories
      return activeMetal === 'Diamond'
        ? ['Necklace', 'Pendant & Chain', 'Ring', 'Earring', 'Bracelet']
        : ['Necklace', 'Pendant & Chain', 'Ring', 'Earring', 'Bracelet', 'Anklet']
    }
    const union = new Set()
    categories.forEach((c) => (c.subcategories || []).forEach((s) => union.add(s)))
    return union.size
      ? Array.from(union)
      : ['Necklace', 'Pendant & Chain', 'Ring', 'Earring', 'Bracelet', 'Anklet']
  }, [activeMetal, categories])

  const filtered = useMemo(() => {
    const q = (isSearchPage ? urlQuery || keyword : keyword).trim().toLowerCase()
    const list = products.filter((p) => {
      if (presetFlag === 'bridal' && !p.isBridal) return false
      if (presetFlag === 'new' && !p.isNewArrival) return false
      if (presetFlag === 'bestseller' && !p.isBestseller) return false
      if (activeMetal !== 'All' && p.metal.toLowerCase() !== activeMetal.toLowerCase()) return false
      if (activeSubcategory !== 'All' && p.category.toLowerCase() !== activeSubcategory.toLowerCase()) return false
      if (p.price > maxPrice) return false
      if (q) {
        const hay = `${p.name} ${p.metal} ${p.category} ${p.purity} ${p.sku} ${p.description}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price)
    if (sortBy === 'rating') return [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0))
    return list
  }, [products, presetFlag, activeMetal, activeSubcategory, maxPrice, sortBy, keyword, urlQuery, isSearchPage])

  const handleCategoryChange = (nextMetal) => {
    setMetalFilter(nextMetal)
    if (nextMetal === 'Diamond' && subcategoryFilter === 'Anklet') {
      setSubcategoryFilter('All')
    }
  }

  return (
    <Layout>
      <PageBanner
        eyebrow={eyebrow}
        title={isSearchPage && urlQuery ? `Search: "${urlQuery}"` : activeSubcategory !== 'All' && presetCategory === 'All' ? `${title} — ${activeSubcategory}` : title}
        subtitle={subtitle || 'Hallmarked precision, transparent weight breakup, and insured delivery across India.'}
        breadcrumb={[{ label: title }]}
      />

      <section className="section-pad-sm">
        <div className="container">
          {/* Category Tabs (Gold & Diamond) */}
          {presetMetal === 'All' && (
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
              {['All', 'Gold', 'Diamond'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`btn btn-sm ${activeMetal === cat ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => handleCategoryChange(cat)}
                >
                  {cat === 'All' ? 'All Categories (Gold & Diamond)' : `${cat} Jewellery`}
                </button>
              ))}
            </div>
          )}

          {/* Subcategory Pills */}
          {presetCategory === 'All' && (
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 22 }}>
              <button
                type="button"
                className={`btn btn-sm ${activeSubcategory === 'All' ? 'btn-dark' : 'btn-outline'}`}
                onClick={() => setSubcategoryFilter('All')}
              >
                All Subcategories
              </button>
              {availableSubcategories.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  className={`btn btn-sm ${activeSubcategory === sub ? 'btn-dark' : 'btn-outline'}`}
                  onClick={() => setSubcategoryFilter(sub)}
                >
                  {sub}
                </button>
              ))}
            </div>
          )}

          {/* Filter & Search Toolbar */}
          <div className="luxury-card" style={{ padding: 20, marginBottom: 28 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, alignItems: 'end' }}>
              <div className="form-group">
                <label className="form-label">Search Catalog</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Keyword, SKU or purity..."
                  value={isSearchPage ? urlQuery || keyword : keyword}
                  onChange={(e) => {
                    setKeyword(e.target.value)
                    if (isSearchPage) setSearchParams(e.target.value ? { q: e.target.value } : {})
                  }}
                />
              </div>

              {presetMetal === 'All' && (
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select className="form-select" value={metalFilter} onChange={(e) => handleCategoryChange(e.target.value)}>
                    <option value="All">All (Gold &amp; Diamond)</option>
                    <option value="Gold">Gold</option>
                    <option value="Diamond">Diamond</option>
                  </select>
                </div>
              )}

              {presetCategory === 'All' && (
                <div className="form-group">
                  <label className="form-label">Subcategory</label>
                  <select className="form-select" value={subcategoryFilter} onChange={(e) => setSubcategoryFilter(e.target.value)}>
                    <option value="All">All Subcategories</option>
                    {availableSubcategories.map((sub) => (
                      <option key={sub} value={sub}>{sub}</option>
                    ))}
                  </select>
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Max Budget: ₹{maxPrice.toLocaleString('en-IN')}</label>
                <input
                  type="range"
                  min={5000}
                  max={600000}
                  step={5000}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Sort By</label>
                <select className="form-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="featured">Curated Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--border-hairline)', fontSize: '0.86rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--ink-secondary)' }}>
                <SlidersHorizontal size={14} color="var(--gold-deep)" />
                Showing <strong>{filtered.length}</strong> certified creations
              </span>
              {(keyword || metalFilter !== 'All' || subcategoryFilter !== 'All' || maxPrice < 600000) && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    setKeyword('')
                    setMetalFilter('All')
                    setSubcategoryFilter('All')
                    setMaxPrice(600000)
                    if (isSearchPage) setSearchParams({})
                  }}
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          {/* Product Grid */}
          {filtered.length > 0 ? (
            <div className="grid-4">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="luxury-card" style={{ padding: 52, textAlign: 'center' }}>
              <Search size={36} color="var(--gold-primary)" style={{ margin: '0 auto 12px' }} />
              <h3>No Jewellery Pieces Match Your Current Filters</h3>
              <p>Explore our Gold and Diamond collections or reset your filters.</p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setKeyword('')
                    setMetalFilter('All')
                    setSubcategoryFilter('All')
                    setMaxPrice(600000)
                  }}
                >
                  Show All Jewellery
                </button>
                <Link to="/collections/gold" className="btn btn-outline">Browse Gold</Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  )
}
