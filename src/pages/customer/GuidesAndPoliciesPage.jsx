import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import Layout from '../../components/Layout'
import PageBanner from '../../components/PageBanner'
import { FAQ_ITEMS } from '../../data/editorialData'

export function FAQsPage() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <Layout>
      <PageBanner
        eyebrow="PATRON ASSISTANCE"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about BIS hallmarking, insured delivery, returns, and exchange."
        breadcrumb={[{ label: 'FAQs' }]}
      />
      <section className="section-pad-sm">
        <div className="container" style={{ maxWidth: 860, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={item.q} className="luxury-card" style={{ padding: 22 }}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    padding: 0,
                    gap: 14,
                  }}
                >
                  <div>
                    <span className="eyebrow" style={{ marginBottom: 4 }}>{item.category}</span>
                    <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{item.q}</h3>
                  </div>
                  {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                {isOpen && <p style={{ marginTop: 14, marginBottom: 0 }}>{item.a}</p>}
              </div>
            )
          })}
        </div>
      </section>
    </Layout>
  )
}

export function CareGuidePage() {
  const guides = [
    { metal: '22K Yellow Gold', tips: ['Store pieces separately in velvet-lined compartments to prevent surface micro-scratches.', 'Clean gently with lukewarm water, mild soap, and a soft-bristle brush; pat dry with lint-free cotton.', 'Remove gold bangles and rings before swimming in chlorinated pools or lifting weights.'] },
    { metal: '18K Rose & White Gold', tips: ['Apply perfume, hairspray, and lotion at least ten minutes before putting on 18K diamond settings.', 'Keep clasps and articulated necklace links flat inside padded satin trays.', 'Schedule a complimentary rhodium polish touch-up for 18K white gold every 18–24 months.'] },
    { metal: 'Diamond & Gemstone Jewellery', tips: ['Although diamonds are hardest on the Mohs scale, prongs benefit from inspection every 6 months.', 'Emeralds and pearls should never be placed in ultrasonic cleaners; wipe with a damp soft cloth only.', 'Enjoy complimentary annual spa polishing at any RUDRAKSH boutique.'] },
    { metal: 'Bridal Polki & Jadau Heirlooms', tips: ['Wrap each bridal choker in acid-free butter paper before placing it inside your velvet box.', 'Never expose uncut polki settings to steam or chemical jewellery dips.', 'Bring bridal suites in prior to wedding ceremonies for complimentary clasp tightening.'] },
  ]

  return (
    <Layout>
      <PageBanner eyebrow="LONGEVITY RITUALS" title="Jewellery Care Guide" subtitle="Preserve the radiance of your 22K gold and certified diamond heirlooms." breadcrumb={[{ label: 'Jewellery Care Guide' }]} />
      <section className="section-pad-sm">
        <div className="container grid-2">
          {guides.map((g) => (
            <div key={g.metal} className="luxury-card" style={{ padding: 26 }}>
              <h3>{g.metal}</h3>
              <ul style={{ paddingLeft: 18, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {g.tips.map((t) => <li key={t} style={{ color: 'var(--ink-secondary)' }}>{t}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  )
}

export function SizeGuidePage() {
  const ringSizes = [
    { ind: '10', circum: '50.0 mm', diam: '15.9 mm', us: '5.25' },
    { ind: '12', circum: '52.0 mm', diam: '16.5 mm', us: '6' },
    { ind: '14', circum: '54.4 mm', diam: '17.3 mm', us: '7' },
    { ind: '16', circum: '56.3 mm', diam: '17.9 mm', us: '7.75' },
    { ind: '18', circum: '58.4 mm', diam: '18.6 mm', us: '8.5' },
    { ind: '20', circum: '60.3 mm', diam: '19.2 mm', us: '9.25' },
  ]

  return (
    <Layout>
      <PageBanner eyebrow="PRECISION FIT" title="Jewellery Size Guide" subtitle="Find your exact Indian ring, bangle, and necklace length measurements." breadcrumb={[{ label: 'Jewellery Size Guide' }]} />
      <section className="section-pad-sm">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div className="luxury-card" style={{ padding: 26 }}>
            <h3>Ring Size Conversion Chart</h3>
            <p>Measure the inner diameter of a well-fitting ring or wrap a non-stretch paper strip around the base of your finger.</p>
            <div className="data-table-wrap">
              <table className="data-table">
                <thead>
                  <tr><th>Indian Size</th><th>Inner Circumference</th><th>Inner Diameter</th><th>US Equivalent</th></tr>
                </thead>
                <tbody>
                  {ringSizes.map((r) => (
                    <tr key={r.ind}><td><strong>{r.ind}</strong></td><td>{r.circum}</td><td>{r.diam}</td><td>{r.us}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid-2">
            <div className="luxury-card" style={{ padding: 24 }}>
              <h3>Bangle &amp; Kada Sizes</h3>
              <ul style={{ paddingLeft: 18, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <li><strong>2.2 (XS):</strong> 54.0 mm inner diameter · 17.0 cm circumference</li>
                <li><strong>2.4 (S/M):</strong> 57.2 mm inner diameter · 18.0 cm circumference</li>
                <li><strong>2.6 (M/L):</strong> 60.3 mm inner diameter · 19.0 cm circumference</li>
                <li><strong>2.8 (XL):</strong> 63.5 mm inner diameter · 20.0 cm circumference</li>
              </ul>
            </div>
            <div className="luxury-card" style={{ padding: 24 }}>
              <h3>Necklace &amp; Chain Lengths</h3>
              <ul style={{ paddingLeft: 18, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <li><strong>16 inches (Collar / Choker):</strong> Sits gracefully at the collarbone.</li>
                <li><strong>18 inches (Princess):</strong> Ideal for mangalsutras &amp; daily diamond pendants.</li>
                <li><strong>20–22 inches (Matinee):</strong> Classic layering length for gold chains &amp; haars.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}

function PolicyTemplate({ eyebrow, title, subtitle, sections }) {
  return (
    <Layout>
      <PageBanner eyebrow={eyebrow} title={title} subtitle={subtitle} breadcrumb={[{ label: title }]} />
      <section className="section-pad-sm">
        <div className="container" style={{ maxWidth: 880, display: 'flex', flexDirection: 'column', gap: 20 }}>
          {sections.map((sec) => (
            <div key={sec.heading} className="luxury-card" style={{ padding: 26 }}>
              <h3 style={{ marginBottom: 10 }}>{sec.heading}</h3>
              <p style={{ margin: 0 }}>{sec.body}</p>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  )
}

export function ShippingPolicyPage() {
  return (
    <PolicyTemplate
      eyebrow="INSURED LOGISTICS"
      title="Shipping Policy"
      subtitle="100% transit-insured armoured delivery to 19,000+ Indian PIN codes."
      sections={[
        { heading: 'Complimentary Insured Shipping', body: 'All orders above ₹15,000 ship completely free via insured armoured jewellery couriers (BlueDart Apex / Sequel Logistics). Orders below ₹15,000 carry a nominal ₹450 insured handling fee.' },
        { heading: 'Dispatch Timelines', body: 'In-stock hallmarked pieces dispatch within 24–48 business hours after BIS quality check. Made-to-order bridal sets ship within 10–14 business days with milestone updates.' },
        { heading: 'OTP & Photo ID Verification', body: 'For your financial security, every delivery requires the recipient to present a valid government ID and confirm the delivery OTP sent to the registered mobile number.' },
      ]}
    />
  )
}

export function ReturnPolicyPage() {
  return (
    <PolicyTemplate
      eyebrow="PATRON ASSURANCE"
      title="Return Policy"
      subtitle="Shop online with complete confidence under our 15-Day Zero-Question Return Guarantee."
      sections={[
        { heading: '15-Day Full Refund Window', body: 'If you are not delighted with your purchase, request a complimentary insured reverse pickup within 15 days of delivery. Returned pieces must be unworn with intact security tags and original BIS/IGI certificates.' },
        { heading: 'Refund Timeline', body: 'Upon vault inspection (completed within 48 hours of receipt), 100% of the invoice value is refunded to your original payment method within 3–5 business days.' },
        { heading: 'Custom & Engraved Creations', body: 'Bespoke bridal orders customised to unique gemstone specifications or personalised engravings are covered under our Lifetime Exchange policy rather than cash refund.' },
      ]}
    />
  )
}

export function ExchangePolicyPage() {
  return (
    <PolicyTemplate
      eyebrow="LIFETIME VALUE"
      title="Exchange & Buyback Policy"
      subtitle="Transparent lifetime upgrade and old gold exchange across every RUDRAKSH salon."
      sections={[
        { heading: '100% Prevailing Gold Value', body: 'Upgrade any RUDRAKSH 22K or 18K gold ornament at 100% of the prevailing daily gold rate on the net metal weight, with zero purity deduction.' },
        { heading: 'Diamond & Platinum Upgrades', body: 'Certified diamond jewellery qualifies for 100% exchange value on diamonds up to ₹5,00,000 (prevailing catalog rate) and 90% direct buyback value.' },
        { heading: 'Non-Rudraksh Old Gold Exchange', body: 'Bring old hallmarked or non-hallmarked family gold to any boutique for non-destructive XRF spectrometer testing in front of you and instant zero-deduction upgrade credit.' },
      ]}
    />
  )
}

export function PrivacyPolicyPage() {
  return (
    <PolicyTemplate
      eyebrow="DATA PROTECTION"
      title="Privacy Policy"
      subtitle="How RUDRAKSH SILVER & GOLD safeguards your personal and financial data."
      sections={[
        { heading: 'Zero Plain-Text Password Storage', body: 'Customer and administrator credentials are authenticated exclusively through encrypted Firebase Authentication or cryptographic SHA-256 verification. Plain-text passwords are never stored in any database or log.' },
        { heading: 'Data Usage & Encryption', body: 'We collect only the contact and shipping details strictly required to fulfil insured deliveries, issue GST/BIS invoices, and manage your loyalty rewards. Payment card numbers are processed via PCI-DSS compliant gateways.' },
        { heading: 'Your Privacy Rights', body: 'You may view, update, or request deletion of your patron profile anytime from My Account or by emailing concierge@rudrakshjewels.in.' },
      ]}
    />
  )
}

export function TermsPage() {
  return (
    <PolicyTemplate
      eyebrow="LEGAL TERMS"
      title="Terms & Conditions"
      subtitle="Transparent terms governing purchases, hallmark warranties, and website usage."
      sections={[
        { heading: 'Pricing & Metal Rate Fluctuations', body: 'Product prices reflect prevailing 24K, 22K, and 18K gold bullion rates, IGI diamond grades, artisan making charges, and 3% GST as applicable under Indian tax law.' },
        { heading: 'Weight Tolerance', body: 'Because heritage ornaments are handcrafted by master karigars, actual net metal weight may vary by ±0.05 g. Any differential is transparently reconciled on your final invoice.' },
        { heading: 'Governing Jurisdiction', body: 'All transactions with RUDRAKSH SILVER & GOLD are governed by the laws of India, with exclusive jurisdiction vested in Mumbai, Maharashtra courts.' },
      ]}
    />
  )
}
