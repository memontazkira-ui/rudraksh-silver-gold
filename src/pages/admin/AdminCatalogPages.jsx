import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Edit, Plus, Trash2, Upload } from 'lucide-react'
import AdminLayout from '../../components/AdminLayout'
import { useStore } from '../../context/StoreContext'
import { uploadMediaFile } from '../../firebase/storageService'
import { SUBCATEGORIES_BY_CATEGORY } from '../../data/seedCatalog'
import { formatINR, formatWeight } from '../../utils/formatters'

const GALLERY_PRESETS = [
  '/images/products/gold-necklace-1.jpg',
  '/images/products/diamond-necklace-1.jpg',
  '/images/products/diamond-Ring-1.jpg',
  '/images/products/gold-Earring-1.jpg',
  '/images/products/gold-Bracelet-1.jpg',
  '/images/products/diamond-Chain-and-Pendant-1.jpg',
  '/images/products/gold-Anklet-1.jpg',
  '/images/products/diamond-Bracelet-4.jpg',
]

export function AdminProductsPage() {
  const { products, deleteProduct } = useStore()
  const [query, setQuery] = useState('')
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.sku.toLowerCase().includes(query.toLowerCase()) ||
      p.metal.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <AdminLayout title="Product Management" subtitle="Create, edit, and curate every ornament across RUDRAKSH SILVER & GOLD.">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap', marginBottom: 20 }}>
        <input
          type="text"
          className="form-input"
          style={{ maxWidth: 340 }}
          placeholder="Filter by name, SKU, or metal..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Link to="/admin/products/new" className="btn btn-primary">
          <Plus size={16} /> Add New Product
        </Link>
      </div>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Piece</th>
              <th>SKU</th>
              <th>Metal &amp; Category</th>
              <th>Weight</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <img src={p.images?.[0]} alt={p.name} style={{ width: 46, height: 46, objectFit: 'cover', borderRadius: 6 }} />
                    <div>
                      <strong>{p.name}</strong>
                      <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>{p.purity}</div>
                    </div>
                  </div>
                </td>
                <td className="mono">{p.sku}</td>
                <td>{p.metal} · {p.category}</td>
                <td>{formatWeight(p.grossWeight)}</td>
                <td><strong>{formatINR(p.price)}</strong></td>
                <td>
                  <span className={`badge ${p.stock <= 5 ? 'badge-warning' : 'badge-success'}`}>
                    {p.stock} units
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <Link to={`/admin/products/edit/${p.id}`} className="btn btn-ghost btn-sm"><Edit size={14} /></Link>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => deleteProduct(p.id)} aria-label="Delete product">
                      <Trash2 size={14} color="var(--status-danger)" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  )
}

export function AdminProductFormPage({ mode = 'create' }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const { products, categories, addProduct, updateProduct, notify } = useStore()
  const existing = mode === 'edit' ? products.find((p) => p.id === id) : null

  const [form, setForm] = useState(() => ({
    name: existing?.name || '',
    sku: existing?.sku || `RSG-NEW-${String(Date.now()).slice(-4)}`,
    metal: existing?.metal || 'Gold',
    category: existing?.category || 'Ring',
    purity: existing?.purity || '22K (916) BIS Hallmarked',
    grossWeight: existing?.grossWeight || 6.5,
    netWeight: existing?.netWeight || 6.2,
    stoneWeight: existing?.stoneWeight || 0.3,
    stoneValue: existing?.stoneValue || 0,
    makingCharges: existing?.makingCharges || 7500,
    price: existing?.price || 58500,
    compareAtPrice: existing?.compareAtPrice || 64000,
    stock: existing?.stock ?? 10,
    hallmarkCode: existing?.hallmarkCode || 'HUID-NEW916',
    sizesText: existing?.sizes?.join(', ') || '12, 14, 16',
    imageUrl: existing?.images?.[0] || GALLERY_PRESETS[0],
    description: existing?.description || 'Handcrafted BIS hallmarked piece from RUDRAKSH SILVER & GOLD.',
    isBridal: existing?.isBridal || false,
    isNewArrival: existing?.isNewArrival ?? true,
    isBestseller: existing?.isBestseller || false,
  }))
  const [uploading, setUploading] = useState(false)

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const url = await uploadMediaFile(file, 'products')
      setForm((prev) => ({ ...prev, imageUrl: url }))
      notify('Image uploaded successfully.')
    } catch (err) {
      notify(err.message || 'Upload failed.', 'warning')
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    const payload = {
      name: form.name.trim(),
      sku: form.sku.trim(),
      metal: form.metal,
      category: form.category,
      purity: form.purity,
      grossWeight: Number(form.grossWeight),
      netWeight: Number(form.netWeight),
      stoneWeight: Number(form.stoneWeight),
      stoneValue: Number(form.stoneValue),
      makingCharges: Number(form.makingCharges),
      price: Number(form.price),
      compareAtPrice: Number(form.compareAtPrice),
      stock: Number(form.stock),
      hallmarkCode: form.hallmarkCode.trim(),
      sizes: form.sizesText.split(',').map((s) => s.trim()).filter(Boolean),
      images: [form.imageUrl],
      description: form.description,
      isBridal: Boolean(form.isBridal),
      isNewArrival: Boolean(form.isNewArrival),
      isBestseller: Boolean(form.isBestseller),
    }
    if (mode === 'edit' && existing) {
      updateProduct(existing.id, payload)
    } else {
      addProduct(payload)
    }
    navigate('/admin/products')
  }

  const allowedSubcategories =
    categories.find((c) => c.name === form.metal)?.subcategories ||
    SUBCATEGORIES_BY_CATEGORY[form.metal] ||
    SUBCATEGORIES_BY_CATEGORY.Gold

  const handleMetalChange = (nextMetal) => {
    const nextSubs =
      categories.find((c) => c.name === nextMetal)?.subcategories ||
      SUBCATEGORIES_BY_CATEGORY[nextMetal] ||
      []
    setForm((prev) => ({
      ...prev,
      metal: nextMetal,
      category: nextSubs.includes(prev.category) ? prev.category : nextSubs[0] || 'Necklace',
    }))
  }

  return (
    <AdminLayout
      title={mode === 'edit' ? `Edit Product: ${existing?.name || ''}` : 'Add New Product'}
      subtitle="Configure precious metal specifications, HUID certification, and vault pricing."
    >
      <form onSubmit={handleSubmit} className="luxury-card" style={{ padding: 28, maxWidth: 920 }}>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Product Title *</label>
            <input className="form-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">SKU Code *</label>
            <input className="form-input mono" required value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Category (Gold / Diamond)</label>
            <select className="form-select" value={form.metal} onChange={(e) => handleMetalChange(e.target.value)}>
              <option value="Gold">Gold</option>
              <option value="Diamond">Diamond</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Subcategory</label>
            <select className="form-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {allowedSubcategories.map((sub) => <option key={sub} value={sub}>{sub}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Purity Grade</label>
            <input className="form-input" value={form.purity} onChange={(e) => setForm({ ...form, purity: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">BIS HUID / IGI / PGI Code</label>
            <input className="form-input mono" value={form.hallmarkCode} onChange={(e) => setForm({ ...form, hallmarkCode: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Price (INR) *</label>
            <input className="form-input" type="number" min={1} required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Compare-At Price (INR)</label>
            <input className="form-input" type="number" min={0} value={form.compareAtPrice} onChange={(e) => setForm({ ...form, compareAtPrice: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Gross Weight (g)</label>
            <input className="form-input" type="number" step="0.01" value={form.grossWeight} onChange={(e) => setForm({ ...form, grossWeight: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Net Weight (g)</label>
            <input className="form-input" type="number" step="0.01" value={form.netWeight} onChange={(e) => setForm({ ...form, netWeight: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Vault Stock Units</label>
            <input className="form-input" type="number" min={0} value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Available Sizes (comma-separated)</label>
            <input className="form-input" value={form.sizesText} onChange={(e) => setForm({ ...form, sizesText: e.target.value })} />
          </div>

          <div className="form-group full">
            <label className="form-label">Product Image (Select studio photo or upload via Firebase Storage)</label>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <img src={form.imageUrl} alt="Preview" style={{ width: 68, height: 68, objectFit: 'cover', borderRadius: 8, border: '1px solid var(--border-hairline)' }} />
              <select className="form-select" style={{ flex: 1, minWidth: 220 }} value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}>
                {GALLERY_PRESETS.map((src) => <option key={src} value={src}>{src}</option>)}
                {!GALLERY_PRESETS.includes(form.imageUrl) && <option value={form.imageUrl}>Custom Uploaded Image</option>}
              </select>
              <label className="btn btn-outline btn-sm" style={{ cursor: 'pointer' }}>
                <Upload size={14} /> {uploading ? 'Uploading...' : 'Upload Image'}
                <input type="file" accept="image/*" hidden onChange={handleFileUpload} />
              </label>
            </div>
          </div>

          <div className="form-group full">
            <label className="form-label">Craftsmanship Description</label>
            <textarea className="form-textarea" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>

          <div className="form-group full" style={{ flexDirection: 'row', gap: 22, flexWrap: 'wrap' }}>
            <label><input type="checkbox" checked={form.isBridal} onChange={(e) => setForm({ ...form, isBridal: e.target.checked })} /> Bridal Collection</label>
            <label><input type="checkbox" checked={form.isNewArrival} onChange={(e) => setForm({ ...form, isNewArrival: e.target.checked })} /> New Arrival</label>
            <label><input type="checkbox" checked={form.isBestseller} onChange={(e) => setForm({ ...form, isBestseller: e.target.checked })} /> Bestseller</label>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 12, marginTop: 22 }}>
          <button type="submit" className="btn btn-primary">{mode === 'edit' ? 'Save Product Changes' : 'Publish Product'}</button>
          <Link to="/admin/products" className="btn btn-ghost">Cancel</Link>
        </div>
      </form>
    </AdminLayout>
  )
}

export function AdminCategoriesPage() {
  const { categories, updateCategory } = useStore()
  const [selectedCatId, setSelectedCatId] = useState(categories[0]?.id || 'cat-gold')
  const [newSub, setNewSub] = useState('')

  const activeCategory = categories.find((c) => c.id === selectedCatId) || categories[0]

  const handleAddSub = (e) => {
    e.preventDefault()
    const clean = newSub.trim()
    if (!clean || !activeCategory) return
    const existingSubs = activeCategory.subcategories || []
    if (!existingSubs.includes(clean)) {
      updateCategory(activeCategory.id, { subcategories: [...existingSubs, clean] })
    }
    setNewSub('')
  }

  const handleRemoveSub = (cat, sub) => {
    updateCategory(cat.id, {
      subcategories: (cat.subcategories || []).filter((s) => s !== sub),
    })
  }

  return (
    <AdminLayout title="Category & Subcategory Management" subtitle="Manage the two primary categories (Gold & Diamond) and their jewellery subcategories.">
      <div className="grid-2" style={{ gridTemplateColumns: '1fr 1.6fr', gap: 24, alignItems: 'start' }}>
        <form onSubmit={handleAddSub} className="luxury-card" style={{ padding: 24 }}>
          <h3>Add Subcategory</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="form-group">
              <label className="form-label">Parent Category</label>
              <select className="form-select" value={selectedCatId} onChange={(e) => setSelectedCatId(e.target.value)}>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Subcategory Name *</label>
              <input className="form-input" required value={newSub} onChange={(e) => setNewSub(e.target.value)} placeholder="e.g. Necklace" />
            </div>
            <button type="submit" className="btn btn-primary">Add Subcategory</button>
          </div>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {categories.map((cat) => (
            <div key={cat.id} className="luxury-card" style={{ padding: 22 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img src={cat.image} alt={cat.name} style={{ width: 46, height: 46, objectFit: 'cover', borderRadius: 6 }} />
                  <div>
                    <h3 style={{ margin: 0 }}>{cat.name} Category</h3>
                    <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{cat.route}</span>
                  </div>
                </div>
                <span className="badge badge-gold">{(cat.subcategories || []).length} subcategories</span>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {(cat.subcategories || []).map((sub) => (
                  <span key={sub} className="badge badge-gold" style={{ gap: 8, padding: '6px 12px' }}>
                    {sub}
                    <button
                      type="button"
                      onClick={() => handleRemoveSub(cat, sub)}
                      aria-label={`Remove ${sub}`}
                      style={{ background: 'none', border: 'none', padding: 0, color: 'var(--status-danger)', fontWeight: 700 }}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  )
}

export function AdminInventoryPage() {
  const { products, updateStock } = useStore()

  return (
    <AdminLayout title="Inventory Management" subtitle="Monitor vault quantities and adjust real-time stock counts per SKU.">
      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr><th>SKU</th><th>Product</th><th>Metal</th><th>Hallmark</th><th>Stock Level</th><th>Quick Adjust</th></tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td className="mono">{p.sku}</td>
                <td><strong>{p.name}</strong></td>
                <td>{p.metal}</td>
                <td className="mono">{p.hallmarkCode}</td>
                <td>
                  <span className={`badge ${p.stock === 0 ? 'badge-danger' : p.stock <= 5 ? 'badge-warning' : 'badge-success'}`}>
                    {p.stock} units
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => updateStock(p.id, p.stock - 1)}>−1</button>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => updateStock(p.id, p.stock + 5)}>+5</button>
                    <input
                      type="number"
                      className="form-input"
                      style={{ width: 78, padding: '6px 10px' }}
                      value={p.stock}
                      onChange={(e) => updateStock(p.id, e.target.value)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  )
}
