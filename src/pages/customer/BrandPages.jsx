import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Award, Calendar, Clock, Mail, MapPin, Phone, Send, Sparkles } from 'lucide-react'
import Layout from '../../components/Layout'
import PageBanner from '../../components/PageBanner'
import { STORES } from '../../data/editorialData'
import { useStore } from '../../context/StoreContext'
import { validateRequired } from '../../utils/validators'

export function AboutUsPage() {
  return (
    <Layout>
      <PageBanner
        eyebrow="HOUSE OF RUDRAKSH"
        title="About RUDRAKSH SILVER & GOLD"
        subtitle="Where sacred Indian karigari meets certified contemporary luxury."
        breadcrumb={[{ label: 'About Us' }]}
      />
      <section className="section-pad-sm">
        <div className="container">
          <div className="grid-2" style={{ gap: 38, alignItems: 'center', marginBottom: 48 }}>
            <img
              src="/images/banners/banner-emerald-bridal.png"
              alt="RUDRAKSH Craftsmanship"
              style={{ borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-hairline)' }}
            />
            <div>
              <span className="eyebrow">OUR ETHOS</span>
              <h2>Purity Without Compromise</h2>
              <p>
                RUDRAKSH SILVER &amp; GOLD was founded on a singular promise: every ornament—whether an everyday 22K gold nose pin or a royal bridal diamond emerald haar—deserves transparent weight pricing, certified purity, and heirloom finishing.
              </p>
              <p>
                Every gold piece is laser-etched with a verifiable 6-digit BIS HUID hallmark, and every diamond creation is graded by IGI/SGL laboratories for enduring brilliance.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 20 }}>
                <Link to="/our-story" className="btn btn-primary">Read Our Story</Link>
                <Link to="/stores" className="btn btn-outline">Visit Our Boutiques</Link>
              </div>
            </div>
          </div>

          <div className="grid-3">
            <div className="luxury-card" style={{ padding: 24 }}>
              <Award size={26} color="var(--gold-deep)" />
              <h3 style={{ marginTop: 12 }}>100% HUID Hallmarked</h3>
              <p style={{ margin: 0 }}>Full compliance with Bureau of Indian Standards 916 &amp; 750 gold hallmarking.</p>
            </div>
            <div className="luxury-card" style={{ padding: 24 }}>
              <Sparkles size={26} color="var(--gold-deep)" />
              <h3 style={{ marginTop: 12 }}>Ethical Gemstone Sourcing</h3>
              <p style={{ margin: 0 }}>Conflict-free IGI VVS–VS diamonds and responsibly mined Zambian emeralds.</p>
            </div>
            <div className="luxury-card" style={{ padding: 24 }}>
              <ShieldCheckIcon />
              <h3 style={{ marginTop: 12 }}>Lifetime Patron Care</h3>
              <p style={{ margin: 0 }}>Complimentary ultrasonic spa cleaning, prong checks, and 100% value exchange.</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}

function ShieldCheckIcon() {
  return <Award size={26} color="var(--gold-deep)" />
}

export function OurStoryPage() {
  return (
    <Layout>
      <PageBanner
        eyebrow="HERITAGE TIMELINE"
        title="Our Story"
        subtitle="Three generations of goldsmithing mastery—evolved for today's discerning patron."
        breadcrumb={[{ label: 'Our Story' }]}
      />
      <section className="section-pad-sm">
        <div className="container" style={{ maxWidth: 960 }}>
          <div className="luxury-card" style={{ padding: 34, marginBottom: 28 }}>
            <div className="grid-2" style={{ gap: 28, alignItems: 'center' }}>
              <div>
                <span className="eyebrow">1978 · JAIPUR &amp; MUMBAI</span>
                <h2>From Master Karigar Bench To Modern Flagship</h2>
                <p>
                  Our journey began in the heritage lanes of Johari Bazaar, crafting custom temple necklaces and pure silver ceremonial vessels for royal households. Over four decades later, RUDRAKSH SILVER &amp; GOLD bridges ancestral filigree artistry with modern diamond engineering.
                </p>
              </div>
              <img src="/images/banners/banner-floral-pendant.png" alt="Rudraksh Atelier" style={{ borderRadius: 'var(--radius-md)' }} />
            </div>
          </div>

          <div className="grid-3">
            {[
              { year: '1978', title: 'First Karigar Workshop', desc: 'Hand-forged 22K gold kadas and pure silver heirloom pieces.' },
              { year: '2008', title: 'IGI & BIS Integration', desc: 'Pioneered transparent weight-and-making-charge billing for every customer.' },
              { year: '2026', title: 'Digital Vault & 4 Salons', desc: 'Seamless online luxury concierge with insured pan-India armoured delivery.' },
            ].map((item) => (
              <div key={item.year} className="luxury-card" style={{ padding: 24 }}>
                <span className="eyebrow">{item.year}</span>
                <h3>{item.title}</h3>
                <p style={{ margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  )
}

export function ContactUsPage() {
  const { settings, notify } = useStore()
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: 'Jewellery Inquiry', message: '' })
  const [errors, setErrors] = useState({})

  const handleSubmit = (e) => {
    e.preventDefault()
    const validation = validateRequired({
      name: { value: form.name, label: 'Name' },
      email: { value: form.email, label: 'Email', type: 'email' },
      phone: { value: form.phone, label: 'Phone', type: 'phone' },
      message: { value: form.message, label: 'Message' },
    })
    if (Object.keys(validation).length > 0) {
      setErrors(validation)
      return
    }
    setErrors({})
    notify('Your message has been received by our Senior Concierge. We will reply within 4 business hours.')
    setForm({ name: '', email: '', phone: '', subject: 'Jewellery Inquiry', message: '' })
  }

  return (
    <Layout>
      <PageBanner
        eyebrow="CONCIERGE DESK"
        title="Contact Us"
        subtitle="Speak directly with our gemologists, bridal stylists, or order care specialists."
        breadcrumb={[{ label: 'Contact Us' }]}
      />
      <section className="section-pad-sm">
        <div className="container">
          <div className="grid-2" style={{ gap: 28, alignItems: 'start' }}>
            <form onSubmit={handleSubmit} className="luxury-card" style={{ padding: 28 }}>
              <h3 style={{ marginBottom: 16 }}>Send Us A Message</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input className="form-input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Mobile Number *</label>
                  <input className="form-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Inquiry Topic</label>
                  <select className="form-select" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
                    <option>Jewellery Inquiry</option>
                    <option>Custom Bridal Order</option>
                    <option>Old Gold Exchange</option>
                    <option>Order &amp; Delivery Support</option>
                  </select>
                </div>
                <div className="form-group full">
                  <label className="form-label">Message *</label>
                  <textarea className="form-textarea" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>
              </div>
              <button type="submit" className="btn btn-primary" style={{ marginTop: 18 }}>
                <Send size={15} /> Send Inquiry
              </button>
            </form>

            <div className="luxury-card" style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
              <h3>Direct Concierge Channels</h3>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Phone size={18} color="var(--gold-deep)" />
                <div>
                  <strong>Telephone</strong>
                  <div>{settings.supportPhone} (10 AM – 8 PM IST)</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Mail size={18} color="var(--gold-deep)" />
                <div>
                  <strong>Email</strong>
                  <div>{settings.supportEmail}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <MapPin size={18} color="var(--gold-deep)" />
                <div>
                  <strong>Flagship Salon</strong>
                  <div>18 Rope Walk Lane, Kala Ghoda, Fort, Mumbai 400001</div>
                </div>
              </div>
              <Link to="/book-appointment" className="btn btn-outline" style={{ width: 'fit-content' }}>
                <Calendar size={15} /> Book Private Video / Salon Appointment
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export function StoreLocatorPage() {
  const [cityFilter, setCityFilter] = useState('All')
  const cities = ['All', ...STORES.map((s) => s.city)]
  const visible = cityFilter === 'All' ? STORES : STORES.filter((s) => s.city === cityFilter)

  return (
    <Layout>
      <PageBanner
        eyebrow="FLAGSHIP BOUTIQUES"
        title="Store Locator"
        subtitle="Experience RUDRAKSH SILVER & GOLD in person across Mumbai, New Delhi, Bengaluru, and Jaipur."
        breadcrumb={[{ label: 'Store Locator' }]}
      />
      <section className="section-pad-sm">
        <div className="container">
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 24 }}>
            {cities.map((city) => (
              <button
                key={city}
                type="button"
                className={`btn btn-sm ${cityFilter === city ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => setCityFilter(city)}
              >
                {city}
              </button>
            ))}
          </div>

          <div className="grid-2">
            {visible.map((store) => (
              <div key={store.id} className="luxury-card" style={{ overflow: 'hidden' }}>
                <img src={store.image} alt={store.name} style={{ width: '100%', height: 220, objectFit: 'cover' }} />
                <div style={{ padding: 24 }}>
                  <span className="eyebrow">{store.city}</span>
                  <h3>{store.name}</h3>
                  <p style={{ fontSize: '0.9rem' }}>{store.address}</p>
                  <div style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
                    <span><Phone size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />{store.phone}</span>
                    <span><Clock size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />{store.hours}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
                    {store.services.map((srv) => (
                      <span key={srv} className="badge badge-gold">{srv}</span>
                    ))}
                  </div>
                  <Link to="/book-appointment" className="btn btn-primary btn-sm">
                    Book Visit To This Boutique
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  )
}

export function BookAppointmentPage() {
  const { bookAppointment } = useStore()
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    store: STORES[0].name,
    service: 'Bridal Trousseau Consultation',
    date: '2026-12-22',
    slot: '03:00 PM',
    notes: '',
  })
  const [errors, setErrors] = useState({})
  const [booked, setBooked] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    const validation = validateRequired({
      name: { value: form.name, label: 'Name' },
      phone: { value: form.phone, label: 'Mobile Number', type: 'phone' },
      email: { value: form.email, label: 'Email', type: 'email' },
      date: { value: form.date, label: 'Preferred Date' },
    })
    if (Object.keys(validation).length > 0) {
      setErrors(validation)
      return
    }
    setErrors({})
    const item = bookAppointment(form)
    setBooked(item)
  }

  return (
    <Layout>
      <PageBanner
        eyebrow="PRIVATE ATELIER"
        title="Book An Appointment"
        subtitle="Reserve a private viewing suite or live HD video consultation with our senior gemologists."
        breadcrumb={[{ label: 'Book Appointment' }]}
      />
      <section className="section-pad-sm">
        <div className="container" style={{ maxWidth: 740 }}>
          {booked ? (
            <div className="luxury-card" style={{ padding: 36, textAlign: 'center' }}>
              <span className="eyebrow">RESERVATION CONFIRMED</span>
              <h2>We Look Forward To Welcoming You, {booked.name}</h2>
              <p>
                Reference <strong className="mono">{booked.id}</strong> for <strong>{booked.service}</strong> at <strong>{booked.store}</strong> on <strong>{booked.date}</strong> ({booked.slot}).
              </p>
              <button type="button" className="btn btn-outline" onClick={() => setBooked(null)}>
                Book Another Appointment
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="luxury-card" style={{ padding: 30 }}>
              <h2 style={{ marginBottom: 18 }}>Consultation Request</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Your Name *</label>
                  <input className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Mobile Number *</label>
                  <input className="form-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  {errors.phone && <span className="form-error">{errors.phone}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address *</label>
                  <input className="form-input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>
                <div className="form-group">
                  <label className="form-label">Boutique / Video Salon</label>
                  <select className="form-select" value={form.store} onChange={(e) => setForm({ ...form, store: e.target.value })}>
                    {STORES.map((s) => <option key={s.id}>{s.name}</option>)}
                    <option>Virtual Video Atelier (WhatsApp / Zoom HD)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Consultation Focus</label>
                  <select className="form-select" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
                    <option>Bridal Trousseau Consultation</option>
                    <option>Solitaire Ring Sizing &amp; Selection</option>
                    <option>Old Gold Zero-Deduction Exchange</option>
                    <option>22K Gold &amp; Diamond Gifting</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Preferred Date *</label>
                  <input className="form-input" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Preferred Time Slot</label>
                  <select className="form-select" value={form.slot} onChange={(e) => setForm({ ...form, slot: e.target.value })}>
                    <option>11:30 AM</option>
                    <option>01:30 PM</option>
                    <option>03:00 PM</option>
                    <option>05:30 PM</option>
                    <option>07:00 PM</option>
                  </select>
                </div>
                <div className="form-group full">
                  <label className="form-label">Jewellery Preferences / Notes</label>
                  <textarea className="form-textarea" rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Share ring size, metal preference, or specific SKU..." />
                </div>
              </div>
              <button type="submit" className="btn btn-primary" style={{ marginTop: 20 }}>
                <Calendar size={15} /> Confirm Appointment
              </button>
            </form>
          )}
        </div>
      </section>
    </Layout>
  )
}
