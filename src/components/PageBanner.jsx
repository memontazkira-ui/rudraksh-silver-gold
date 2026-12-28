import { Link } from 'react-router-dom'

export default function PageBanner({ eyebrow, title, subtitle, breadcrumb }) {
  return (
    <section
      style={{
        background: 'linear-gradient(135deg, #FBF8F3 0%, #F1E8D9 100%)',
        borderBottom: '1px solid var(--border-hairline)',
        padding: '48px 0 42px',
      }}
    >
      <div className="container">
        {breadcrumb && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: '0.78rem',
              color: 'var(--ink-muted)',
              marginBottom: 14,
              flexWrap: 'wrap',
            }}
          >
            <Link to="/">Home</Link>
            {breadcrumb.map((item, idx) => (
              <span key={item.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <span>/</span>
                {item.to && idx < breadcrumb.length - 1 ? (
                  <Link to={item.to}>{item.label}</Link>
                ) : (
                  <strong style={{ color: 'var(--gold-deep)', fontWeight: 600 }}>{item.label}</strong>
                )}
              </span>
            ))}
          </div>
        )}
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.1rem)', marginBottom: 10 }}>{title}</h1>
        {subtitle && (
          <p style={{ maxWidth: 680, margin: 0, fontSize: '1.02rem' }}>{subtitle}</p>
        )}
      </div>
    </section>
  )
}
