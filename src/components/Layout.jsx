import { motion } from 'framer-motion'
import { CheckCircle2, Info } from 'lucide-react'
import { useStore } from '../context/StoreContext'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout({ children }) {
  const { toast } = useStore()

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <motion.main
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        style={{ flex: 1 }}
      >
        {children}
      </motion.main>
      <Footer />

      {toast && (
        <div className="toast-banner" role="status">
          {toast.type === 'info' || toast.type === 'warning' ? (
            <Info size={18} color="var(--gold-primary)" />
          ) : (
            <CheckCircle2 size={18} color="var(--gold-primary)" />
          )}
          <span style={{ fontSize: '0.88rem' }}>{toast.message}</span>
        </div>
      )}
    </div>
  )
}
