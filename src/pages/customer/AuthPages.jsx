import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Lock, ShieldCheck, UserPlus } from 'lucide-react'
import Layout from '../../components/Layout'
import PageBanner from '../../components/PageBanner'
import { useStore } from '../../context/StoreContext'
import { validatePassword, validateRequired } from '../../utils/validators'

export function CustomerRegisterPage() {
  const { register } = useStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [busy, setBusy] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError('')
    const validation = validateRequired({
      name: { value: form.name, label: 'Full Name' },
      email: { value: form.email, label: 'Email', type: 'email' },
      phone: { value: form.phone, label: 'Mobile Number', type: 'phone' },
    })
    const pwErr = validatePassword(form.password)
    if (pwErr) validation.password = pwErr
    if (form.password !== form.confirmPassword) {
      validation.confirmPassword = 'Passwords do not match.'
    }
    if (Object.keys(validation).length > 0) {
      setErrors(validation)
      return
    }
    setBusy(true)
    try {
      await register({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      })
      navigate('/account')
    } catch (err) {
      setServerError(err.message || 'Registration failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Layout>
      <PageBanner
        eyebrow="PATRON PRIVILEGE"
        title="Create Your Account"
        subtitle="Join the RUDRAKSH Royal Patron circle for 250 welcome loyalty points, insured vault tracking, and bridal previews."
        breadcrumb={[{ label: 'Register' }]}
      />
      <section className="section-pad-sm">
        <div className="container" style={{ maxWidth: 560 }}>
          <form onSubmit={handleSubmit} className="luxury-card" style={{ padding: 32 }}>
            <h2 style={{ marginBottom: 18 }}>Patron Registration</h2>
            {serverError && <div className="badge badge-danger" style={{ marginBottom: 14, width: '100%', padding: 10 }}>{serverError}</div>}
            <div className="form-grid">
              <div className="form-group full">
                <label className="form-label">Full Name *</label>
                <input className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input className="form-input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Mobile Number *</label>
                <input className="form-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Password *</label>
                <input className="form-input" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
                {errors.password && <span className="form-error">{errors.password}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Confirm Password *</label>
                <input className="form-input" type="password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} />
                {errors.confirmPassword && <span className="form-error">{errors.confirmPassword}</span>}
              </div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 22 }} disabled={busy}>
              <UserPlus size={16} /> {busy ? 'Creating Account...' : 'Create Patron Account'}
            </button>
            <p style={{ textAlign: 'center', marginTop: 16, marginBottom: 0, fontSize: '0.88rem' }}>
              Already registered? <Link to="/login" style={{ color: 'var(--gold-deep)', fontWeight: 600 }}>Sign In Here</Link>
            </p>
          </form>
        </div>
      </section>
    </Layout>
  )
}

export function CustomerLoginPage() {
  const { login, isFirebaseConfigured } = useStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await login(form)
      navigate('/account')
    } catch (err) {
      setError(err.message || 'Sign in failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Layout>
      <PageBanner
        eyebrow="PATRON VAULT"
        title="Customer Sign In"
        subtitle="Access your saved jewellery wishlist, loyalty points, and insured order history."
        breadcrumb={[{ label: 'Login' }]}
      />
      <section className="section-pad-sm">
        <div className="container" style={{ maxWidth: 480 }}>
          <form onSubmit={handleSubmit} className="luxury-card" style={{ padding: 32 }}>
            <h2 style={{ marginBottom: 18 }}>Welcome Back</h2>
            {error && <div className="badge badge-danger" style={{ marginBottom: 14, width: '100%', padding: 10 }}>{error}</div>}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input className="form-input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <input className="form-input" type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 22 }} disabled={busy}>
              <Lock size={15} /> {busy ? 'Verifying...' : 'Sign In Securely'}
            </button>

            <div style={{ marginTop: 16, fontSize: '0.82rem', color: 'var(--ink-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <ShieldCheck size={14} color="var(--gold-deep)" />
              {isFirebaseConfigured ? 'Secured by Firebase Authentication' : 'Encrypted SHA-256 Sandbox Auth (Firebase Ready)'}
            </div>

            <p style={{ textAlign: 'center', marginTop: 18, marginBottom: 0, fontSize: '0.88rem' }}>
              New to RUDRAKSH? <Link to="/register" style={{ color: 'var(--gold-deep)', fontWeight: 600 }}>Create Patron Account</Link>
            </p>
          </form>
        </div>
      </section>
    </Layout>
  )
}
