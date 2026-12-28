import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  Calendar,
  ChevronDown,
  Heart,
  MapPin,
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  User,
  X,
} from 'lucide-react'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../utils/formatters'
import './Navbar.css'

const COLLECTION_LINKS = [
  { label: 'All Jewellery', to: '/jewellery' },
  { label: 'Gold Jewellery', to: '/collections/gold' },
  { label: 'Diamond Jewellery', to: '/collections/diamond' },
]

const GOLD_SUBCATEGORIES = [
  { label: 'Gold Necklace', to: '/collections/gold?sub=Necklace' },
  { label: 'Gold Pendant & Chain', to: '/collections/gold?sub=Pendant+%26+Chain' },
  { label: 'Gold Ring', to: '/collections/gold?sub=Ring' },
  { label: 'Gold Earring', to: '/collections/gold?sub=Earring' },
  { label: 'Gold Bracelet', to: '/collections/gold?sub=Bracelet' },
  { label: 'Gold Anklet', to: '/collections/gold?sub=Anklet' },
]

const DIAMOND_SUBCATEGORIES = [
  { label: 'Diamond Necklace', to: '/collections/diamond?sub=Necklace' },
  { label: 'Diamond Pendant & Chain', to: '/collections/diamond?sub=Pendant+%26+Chain' },
  { label: 'Diamond Ring', to: '/collections/diamond?sub=Ring' },
  { label: 'Diamond Earring', to: '/collections/diamond?sub=Earring' },
  { label: 'Diamond Bracelet', to: '/collections/diamond?sub=Bracelet' },
]

export default function Navbar() {
  const { settings, cartCount, wishlist, customerUser } = useStore()
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (!query.trim()) return
    setSearchOpen(false)
    navigate(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <>
      {/* Top Metal Ticker & Service Bar */}
      <div className="rsg-topbar">
        <div className="container rsg-topbar-inner">
          <div className="rsg-rates">
            <span className="rsg-rate-pill">
              <Sparkles size={12} /> Today&apos;s Gold 22K: {formatINR(settings.metalRates.gold22k)}/g
            </span>
            <span>24K Gold: {formatINR(settings.metalRates.gold24k)}/g</span>
            <span>18K Gold: {formatINR(settings.metalRates.gold18k)}/g</span>
            <span>BIS 916 &amp; IGI Certified</span>
          </div>
          <div className="rsg-topbar-links">
            <Link to="/stores">
              <MapPin size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Boutiques
            </Link>
            <Link to="/book-appointment">
              <Calendar size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Book Atelier
            </Link>
            <Link to="/track-order">
              <Truck size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Track Order
            </Link>
            <Link to="/admin/login">
              <ShieldCheck size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
              Admin
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="rsg-header" onMouseLeave={() => setOpenMenu(null)}>
        <div className="container rsg-header-main">
          <button
            className="rsg-mobile-toggle"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          <Link to="/" className="rsg-brand">
            <span className="rsg-brand-title">RUDRAKSH</span>
            <span className="rsg-brand-sub">SILVER &amp; GOLD</span>
          </Link>

          <nav className="rsg-nav" aria-label="Main navigation">
            <NavLink to="/" className="rsg-nav-link" end>
              Home
            </NavLink>

            <div
              className="rsg-nav-item"
              onMouseEnter={() => setOpenMenu('collections')}
            >
              <button
                type="button"
                className="rsg-nav-link"
                onClick={() => setOpenMenu(openMenu === 'collections' ? null : 'collections')}
              >
                Collections <ChevronDown size={14} />
              </button>
              {openMenu === 'collections' && (
                <div className="rsg-mega-menu">
                  {COLLECTION_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpenMenu(null)}
                    >
                      <span>{item.label}</span>
                      <span>→</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div
              className="rsg-nav-item"
              onMouseEnter={() => setOpenMenu('categories')}
            >
              <button
                type="button"
                className="rsg-nav-link"
                onClick={() => setOpenMenu(openMenu === 'categories' ? null : 'categories')}
              >
                Categories <ChevronDown size={14} />
              </button>
              {openMenu === 'categories' && (
                <div className="rsg-mega-menu" style={{ width: 580, gap: '16px 28px' }}>
                  <div>
                    <Link
                      to="/collections/gold"
                      onClick={() => setOpenMenu(null)}
                      style={{ fontWeight: 700, color: 'var(--gold-deep)', borderBottom: '1px solid var(--border-hairline)', marginBottom: 6 }}
                    >
                      <span>Gold Jewellery</span>
                      <span>→</span>
                    </Link>
                    {GOLD_SUBCATEGORIES.map((item) => (
                      <Link key={item.to} to={item.to} onClick={() => setOpenMenu(null)}>
                        <span>{item.label}</span>
                        <span>→</span>
                      </Link>
                    ))}
                  </div>
                  <div>
                    <Link
                      to="/collections/diamond"
                      onClick={() => setOpenMenu(null)}
                      style={{ fontWeight: 700, color: 'var(--gold-deep)', borderBottom: '1px solid var(--border-hairline)', marginBottom: 6 }}
                    >
                      <span>Diamond Jewellery</span>
                      <span>→</span>
                    </Link>
                    {DIAMOND_SUBCATEGORIES.map((item) => (
                      <Link key={item.to} to={item.to} onClick={() => setOpenMenu(null)}>
                        <span>{item.label}</span>
                        <span>→</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/collections/gold" className="rsg-nav-link">
              Gold
            </NavLink>
            <NavLink to="/collections/diamond" className="rsg-nav-link">
              Diamond
            </NavLink>
            <NavLink to="/offers" className="rsg-nav-link">
              Offers
            </NavLink>
            <NavLink to="/gift-cards" className="rsg-nav-link">
              Gift Cards
            </NavLink>
            <NavLink to="/our-story" className="rsg-nav-link">
              Our Story
            </NavLink>
            <NavLink to="/blog" className="rsg-nav-link">
              Journal
            </NavLink>
          </nav>

          <div className="rsg-actions">
            <button
              type="button"
              className="rsg-icon-btn"
              onClick={() => setSearchOpen((s) => !s)}
              aria-label="Search jewellery"
            >
              <Search size={19} />
            </button>

            <Link
              to={customerUser ? '/account' : '/login'}
              className="rsg-icon-btn"
              aria-label="Customer account"
              title={customerUser ? customerUser.name : 'Sign In'}
            >
              <User size={19} />
            </Link>

            <Link to="/wishlist" className="rsg-icon-btn" aria-label="Wishlist">
              <Heart size={19} />
              {wishlist.length > 0 && (
                <span className="rsg-count-badge">{wishlist.length}</span>
              )}
            </Link>

            <Link to="/cart" className="rsg-icon-btn" aria-label="Shopping Bag">
              <ShoppingBag size={19} />
              {cartCount > 0 && (
                <span className="rsg-count-badge">{cartCount}</span>
              )}
            </Link>
          </div>
        </div>

        {/* Inline Expandable Search Bar */}
        {searchOpen && (
          <div className="rsg-search-bar">
            <div className="container">
              <form className="rsg-search-form" onSubmit={handleSearch}>
                <Search size={18} color="var(--gold-deep)" />
                <input
                  type="text"
                  className="form-input"
                  placeholder="Search gold rings, bridal necklaces, 22K gold, diamond, HUID..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoFocus
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  Search
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                >
                  <X size={16} />
                </button>
              </form>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="rsg-mobile-drawer" onClick={() => setMobileOpen(false)}>
          <div className="rsg-mobile-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Link to="/" className="rsg-brand" onClick={() => setMobileOpen(false)}>
                <span className="rsg-brand-title">RUDRAKSH</span>
                <span className="rsg-brand-sub">SILVER &amp; GOLD</span>
              </Link>
              <button
                type="button"
                className="rsg-icon-btn"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <div className="rsg-mobile-group">
              <h4>Collections</h4>
              {COLLECTION_LINKS.map((item) => (
                <Link key={item.to} to={item.to} onClick={() => setMobileOpen(false)}>
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="rsg-mobile-group">
              <h4>Gold Category</h4>
              {GOLD_SUBCATEGORIES.map((item) => (
                <Link key={item.to} to={item.to} onClick={() => setMobileOpen(false)}>
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="rsg-mobile-group">
              <h4>Diamond Category</h4>
              {DIAMOND_SUBCATEGORIES.map((item) => (
                <Link key={item.to} to={item.to} onClick={() => setMobileOpen(false)}>
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="rsg-mobile-group">
              <h4>Atelier &amp; Care</h4>
              <Link to="/about" onClick={() => setMobileOpen(false)}>About Us</Link>
              <Link to="/our-story" onClick={() => setMobileOpen(false)}>Our Story</Link>
              <Link to="/stores" onClick={() => setMobileOpen(false)}>Store Locator</Link>
              <Link to="/book-appointment" onClick={() => setMobileOpen(false)}>Book Appointment</Link>
              <Link to="/track-order" onClick={() => setMobileOpen(false)}>Order Tracking</Link>
              <Link to="/offers" onClick={() => setMobileOpen(false)}>Offers</Link>
              <Link to="/gift-cards" onClick={() => setMobileOpen(false)}>Gift Cards</Link>
              <Link to="/blog" onClick={() => setMobileOpen(false)}>Journal</Link>
              <Link to="/contact" onClick={() => setMobileOpen(false)}>Contact Us</Link>
              <Link to="/admin/login" onClick={() => setMobileOpen(false)}>Admin Portal</Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
