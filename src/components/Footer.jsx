import { Link } from 'react-router-dom'
import { Award, Mail, MapPin, Phone, RefreshCw, ShieldCheck, Truck } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import './Footer.css'

export default function Footer() {
  const { settings } = useStore()

  return (
    <footer className="rsg-footer">
      <div className="container">
        <div className="rsg-footer-promise">
          <div className="rsg-promise-item">
            <Award size={20} color="var(--gold-primary)" />
            <span>100% BIS 916 &amp; IGI Certified</span>
          </div>
          <div className="rsg-promise-item">
            <Truck size={20} color="var(--gold-primary)" />
            <span>Insured Armoured Delivery</span>
          </div>
          <div className="rsg-promise-item">
            <RefreshCw size={20} color="var(--gold-primary)" />
            <span>Lifetime Exchange &amp; Buyback</span>
          </div>
          <div className="rsg-promise-item">
            <ShieldCheck size={20} color="var(--gold-primary)" />
            <span>15-Day Zero-Question Returns</span>
          </div>
        </div>

        <div className="rsg-footer-grid">
          <div>
            <Link to="/" className="rsg-brand" style={{ marginBottom: 14 }}>
              <span className="rsg-brand-title" style={{ color: '#fff' }}>RUDRAKSH</span>
              <span className="rsg-brand-sub">SILVER &amp; GOLD</span>
            </Link>
            <p style={{ color: 'rgba(250,247,242,0.72)', fontSize: '0.88rem', maxWidth: 290 }}>
              Crafting BIS hallmarked 22K &amp; 18K gold and IGI-certified diamond heirlooms for life&apos;s most sacred milestones.
            </p>
            <p className="mono" style={{ fontSize: '0.74rem', color: 'var(--gold-bright)' }}>
              BIS Reg: {settings.bisLicense}
            </p>
          </div>

          <div>
            <h4>Categories &amp; Subcategories</h4>
            <ul>
              <li><Link to="/collections/gold">Gold Jewellery</Link></li>
              <li><Link to="/collections/diamond">Diamond Jewellery</Link></li>
              <li><Link to="/category/necklaces">Necklace</Link></li>
              <li><Link to="/category/pendants">Pendant &amp; Chain</Link></li>
              <li><Link to="/category/rings">Ring</Link></li>
              <li><Link to="/category/earrings">Earring</Link></li>
              <li><Link to="/category/bracelets">Bracelet</Link></li>
              <li><Link to="/collections/gold?sub=Anklet">Gold Anklet</Link></li>
            </ul>
          </div>

          <div>
            <h4>Our Atelier</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/our-story">Our Story</Link></li>
              <li><Link to="/stores">Store Locator</Link></li>
              <li><Link to="/book-appointment">Book Appointment</Link></li>
              <li><Link to="/gift-cards">Gift Cards</Link></li>
              <li><Link to="/offers">Offers &amp; Privileges</Link></li>
              <li><Link to="/blog">The Rudraksh Journal</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4>Patron Care &amp; Policies</h4>
            <ul>
              <li><Link to="/track-order">Order Tracking</Link></li>
              <li><Link to="/faqs">FAQs</Link></li>
              <li><Link to="/care-guide">Jewellery Care Guide</Link></li>
              <li><Link to="/size-guide">Jewellery Size Guide</Link></li>
              <li><Link to="/shipping-policy">Shipping Policy</Link></li>
              <li><Link to="/return-policy">Return Policy</Link></li>
              <li><Link to="/exchange-policy">Exchange Policy</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms &amp; Conditions</Link></li>
            </ul>
          </div>

          <div>
            <h4>Concierge</h4>
            <ul>
              <li>
                <a href={`mailto:${settings.supportEmail}`}>
                  <Mail size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                  {settings.supportEmail}
                </a>
              </li>
              <li>
                <a href={`tel:${settings.supportPhone}`}>
                  <Phone size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                  {settings.supportPhone}
                </a>
              </li>
              <li>
                <Link to="/stores">
                  <MapPin size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                  Kala Ghoda, Fort, Mumbai
                </Link>
              </li>
            </ul>
            <div style={{ marginTop: 18 }}>
              <Link to="/admin/login" className="btn btn-outline btn-sm" style={{ color: 'var(--gold-bright)', borderColor: 'rgba(200,164,107,0.45)' }}>
                Staff / Admin Portal
              </Link>
            </div>
          </div>
        </div>

        <div className="rsg-footer-bottom">
          <span>© 2026 RUDRAKSH SILVER &amp; GOLD. All Rights Reserved.</span>
          <span>GSTIN: {settings.gstin} · Encrypted SSL Checkout</span>
        </div>
      </div>
    </footer>
  )
}
