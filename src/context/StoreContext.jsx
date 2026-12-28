import { createContext, useContext, useEffect, useState } from 'react'
import {
  INITIAL_APPOINTMENTS,
  INITIAL_BANNERS,
  INITIAL_CATEGORIES,
  INITIAL_COUPONS,
  INITIAL_CUSTOMERS,
  INITIAL_EMPLOYEES,
  INITIAL_ORDERS,
  INITIAL_PAYMENTS,
  INITIAL_PRODUCTS,
  INITIAL_SETTINGS,
} from '../data/seedCatalog'
import {
  getSavedSandboxSession,
  loginCustomer,
  logoutAll,
  registerCustomer,
  subscribeAuth,
  verifyAdminCredentials,
} from '../firebase/authService'
import { isFirebaseConfigured } from '../firebase/config'
import {
  fetchCollection,
  removeDocument,
  syncCartToFirestore,
  upsertDocument,
} from '../firebase/firestoreService'
import { slugify } from '../utils/formatters'

const StoreContext = createContext(null)

const STORAGE_KEYS = {
  products: 'rsg_products_v4',
  categories: 'rsg_categories_v4',
  banners: 'rsg_banners_v4',
  coupons: 'rsg_coupons_v4',
  customers: 'rsg_customers_v4',
  orders: 'rsg_orders_v4',
  payments: 'rsg_payments_v4',
  appointments: 'rsg_appointments_v4',
  employees: 'rsg_employees_v4',
  settings: 'rsg_settings_v4',
  cart: 'rsg_cart_v4',
  wishlist: 'rsg_wishlist_v4',
  adminSession: 'rsg_admin_session_v4',
  giftCards: 'rsg_gift_cards_v4',
}

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => loadState(STORAGE_KEYS.products, INITIAL_PRODUCTS))
  const [categories, setCategories] = useState(() => loadState(STORAGE_KEYS.categories, INITIAL_CATEGORIES))
  const [banners, setBanners] = useState(() => loadState(STORAGE_KEYS.banners, INITIAL_BANNERS))
  const [coupons, setCoupons] = useState(() => loadState(STORAGE_KEYS.coupons, INITIAL_COUPONS))
  const [customers, setCustomers] = useState(() => loadState(STORAGE_KEYS.customers, INITIAL_CUSTOMERS))
  const [orders, setOrders] = useState(() => loadState(STORAGE_KEYS.orders, INITIAL_ORDERS))
  const [payments, setPayments] = useState(() => loadState(STORAGE_KEYS.payments, INITIAL_PAYMENTS))
  const [appointments, setAppointments] = useState(() => loadState(STORAGE_KEYS.appointments, INITIAL_APPOINTMENTS))
  const [employees, setEmployees] = useState(() => loadState(STORAGE_KEYS.employees, INITIAL_EMPLOYEES))
  const [settings, setSettings] = useState(() => loadState(STORAGE_KEYS.settings, INITIAL_SETTINGS))

  const [cart, setCart] = useState(() => loadState(STORAGE_KEYS.cart, []))
  const [wishlist, setWishlist] = useState(() => loadState(STORAGE_KEYS.wishlist, []))
  const [giftCards, setGiftCards] = useState(() => loadState(STORAGE_KEYS.giftCards, []))

  const [customerUser, setCustomerUser] = useState(() => getSavedSandboxSession())
  const [adminUser, setAdminUser] = useState(() => loadState(STORAGE_KEYS.adminSession, null))
  const [toast, setToast] = useState(null)

  const notify = (message, type = 'success') => {
    setToast({ id: Date.now(), message, type })
  }

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(timer)
  }, [toast])

  // Persist locally so reload preserves state seamlessly
  useEffect(() => localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products)), [products])
  useEffect(() => localStorage.setItem(STORAGE_KEYS.categories, JSON.stringify(categories)), [categories])
  useEffect(() => localStorage.setItem(STORAGE_KEYS.banners, JSON.stringify(banners)), [banners])
  useEffect(() => localStorage.setItem(STORAGE_KEYS.coupons, JSON.stringify(coupons)), [coupons])
  useEffect(() => localStorage.setItem(STORAGE_KEYS.customers, JSON.stringify(customers)), [customers])
  useEffect(() => localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders)), [orders])
  useEffect(() => localStorage.setItem(STORAGE_KEYS.payments, JSON.stringify(payments)), [payments])
  useEffect(() => localStorage.setItem(STORAGE_KEYS.appointments, JSON.stringify(appointments)), [appointments])
  useEffect(() => localStorage.setItem(STORAGE_KEYS.employees, JSON.stringify(employees)), [employees])
  useEffect(() => localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings)), [settings])
  useEffect(() => localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist)), [wishlist])
  useEffect(() => localStorage.setItem(STORAGE_KEYS.giftCards, JSON.stringify(giftCards)), [giftCards])
  useEffect(() => {
    if (adminUser) {
      localStorage.setItem(STORAGE_KEYS.adminSession, JSON.stringify(adminUser))
    } else {
      localStorage.removeItem(STORAGE_KEYS.adminSession)
    }
  }, [adminUser])

  // Sync from Firebase Firestore when configured
  useEffect(() => {
    if (!isFirebaseConfigured) return undefined
    let active = true
    ;(async () => {
      try {
        const [fbProducts, fbCategories, fbBanners] = await Promise.all([
          fetchCollection('products'),
          fetchCollection('categories'),
          fetchCollection('banners'),
        ])
        if (!active) return
        if (fbProducts?.length) setProducts(fbProducts)
        if (fbCategories?.length) setCategories(fbCategories)
        if (fbBanners?.length) setBanners(fbBanners)
      } catch {
        // Retain local catalog if Firestore rules or network restrict unauthenticated reads
      }
    })()

    const unsubscribe = subscribeAuth((user) => {
      if (!active) return
      if (user && user.uid) {
        setCustomerUser((prev) =>
          prev?.uid === user.uid
            ? prev
            : {
                uid: user.uid,
                name: user.displayName || user.email?.split('@')[0] || 'Patron',
                email: user.email || '',
                phone: prev?.phone || '',
                tier: prev?.tier || 'Gold Patron',
                loyaltyPoints: prev?.loyaltyPoints ?? 250,
                addresses: prev?.addresses || [],
              }
        )
      }
    })

    return () => {
      active = false
      unsubscribe?.()
    }
  }, [])

  useEffect(() => {
    if (customerUser?.uid && isFirebaseConfigured) {
      syncCartToFirestore(customerUser.uid, cart).catch(() => {})
    }
  }, [cart, customerUser?.uid])

  // Cart Actions
  const addToCart = (product, quantity = 1, selectedSize) => {
    const size = selectedSize || product.sizes?.[0] || 'Standard'
    if (product.stock <= 0) {
      notify('This exquisite piece is currently out of stock.', 'warning')
      return
    }
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product.id && item.size === size)
      if (existing) {
        const nextQty = Math.min(product.stock, existing.quantity + quantity)
        return prev.map((item) =>
          item.productId === product.id && item.size === size
            ? { ...item, quantity: nextQty }
            : item
        )
      }
      return [
        ...prev,
        {
          productId: product.id,
          sku: product.sku,
          name: product.name,
          slug: product.slug,
          metal: product.metal,
          purity: product.purity,
          price: product.price,
          image: product.images?.[0] || '',
          size,
          quantity: Math.min(product.stock, quantity),
          maxStock: product.stock,
        },
      ]
    })
    notify(`${product.name} added to your shopping bag.`)
  }

  const updateCartQuantity = (productId, size, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId !== productId || item.size !== size) return item
          const next = item.quantity + delta
          return { ...item, quantity: Math.min(item.maxStock || 20, next) }
        })
        .filter((item) => item.quantity > 0)
    )
  }

  const removeFromCart = (productId, size) => {
    setCart((prev) => prev.filter((item) => !(item.productId === productId && item.size === size)))
    notify('Item removed from shopping bag.', 'info')
  }

  const clearCart = () => setCart([])

  // Wishlist Actions
  const toggleWishlist = (product) => {
    const exists = wishlist.some((p) => p.id === product.id)
    setWishlist((prev) =>
      exists ? prev.filter((p) => p.id !== product.id) : [...prev, product]
    )
    notify(exists ? 'Removed from wishlist.' : `${product.name} saved to wishlist.`)
  }

  const isInWishlist = (productId) => wishlist.some((p) => p.id === productId)

  // Customer Auth Actions
  const register = async (payload) => {
    const profile = await registerCustomer(payload)
    setCustomerUser(profile)
    setCustomers((prev) => {
      if (prev.some((c) => c.email === profile.email)) return prev
      return [
        {
          id: profile.uid,
          uid: profile.uid,
          name: profile.name,
          email: profile.email,
          phone: profile.phone,
          tier: profile.tier,
          loyaltyPoints: profile.loyaltyPoints,
          totalOrders: 0,
          totalSpent: 0,
          city: 'India',
          joinedAt: new Date().toISOString().slice(0, 10),
        },
        ...prev,
      ]
    })
    notify(`Welcome to RUDRAKSH, ${profile.name}!`)
    return profile
  }

  const login = async (payload) => {
    const profile = await loginCustomer(payload)
    setCustomerUser(profile)
    notify(`Welcome back, ${profile.name}.`)
    return profile
  }

  const logout = async () => {
    await logoutAll()
    setCustomerUser(null)
    notify('Signed out of your RUDRAKSH account.', 'info')
  }

  const updateCustomerProfile = (updates) => {
    if (!customerUser) return
    const next = { ...customerUser, ...updates }
    setCustomerUser(next)
    localStorage.setItem('rudraksh_active_session_v1', JSON.stringify(next))
    setCustomers((prev) =>
      prev.map((c) => (c.uid === next.uid || c.email === next.email ? { ...c, ...updates } : c))
    )
    upsertDocument('customers', next.uid, next).catch(() => {})
    notify('Profile updated successfully.')
  }

  // Admin Auth Actions
  const loginAdmin = async ({ email, password }) => {
    const verified = await verifyAdminCredentials({ email, password, employees })
    setAdminUser(verified)
    notify(`Authenticated as ${verified.name} (${verified.role}).`)
    return verified
  }

  const loginSandboxDemoAdmin = () => {
    if (isFirebaseConfigured) {
      throw new Error('Demo bypass is disabled when Firebase production auth is connected.')
    }
    const lead = employees.find((e) => e.active) || INITIAL_EMPLOYEES[0]
    setAdminUser(lead)
    notify(`Sandbox admin session active for ${lead.name}.`)
    return lead
  }

  const logoutAdmin = async () => {
    if (isFirebaseConfigured) await logoutAll()
    setAdminUser(null)
    notify('Signed out of Admin Atelier.', 'info')
  }

  // Checkout & Orders
  const validateCoupon = (code, subtotal) => {
    const clean = String(code || '').trim().toUpperCase()
    const coupon = coupons.find((c) => c.code === clean && c.active)
    if (!coupon) return { valid: false, discount: 0, message: 'Invalid or expired privilege code.' }
    if (subtotal < coupon.minOrder) {
      return {
        valid: false,
        discount: 0,
        message: `Minimum order value of ₹${coupon.minOrder.toLocaleString('en-IN')} required.`,
      }
    }
    const discount =
      coupon.discountType === 'percent'
        ? Math.min(coupon.maxDiscount || 50000, Math.round((subtotal * coupon.value) / 100))
        : coupon.value
    return { valid: true, discount, coupon, message: `${coupon.code} applied!` }
  }

  const placeOrder = async ({ shippingAddress, customerName, customerEmail, customerPhone, paymentMethod, couponCode }) => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const couponCheck = couponCode ? validateCoupon(couponCode, subtotal) : { valid: false, discount: 0 }
    const discount = couponCheck.valid ? couponCheck.discount : 0
    const shippingFee = subtotal >= settings.freeShippingThreshold ? 0 : 450
    const total = Math.max(0, subtotal - discount + shippingFee)

    const orderNumber = `RSG-2026-${Math.floor(1000 + Math.random() * 9000)}`
    const orderId = `ORD-${Date.now()}`
    const trackingCode = `BD-IN-${Math.floor(10000000 + Math.random() * 89999999)}`
    const customerId = customerUser?.uid || `guest-${Date.now()}`

    const newOrder = {
      id: orderId,
      orderNumber,
      customerId,
      customerName,
      customerEmail,
      customerPhone,
      items: cart,
      subtotal,
      discount,
      shippingFee,
      total,
      couponCode: couponCheck.valid ? couponCode.toUpperCase() : '',
      paymentMethod,
      paymentStatus: paymentMethod.includes('Cash') ? 'Pending COD' : 'Paid',
      status: 'Confirmed',
      trackingCode,
      shippingAddress,
      timeline: [
        { step: 'Order Confirmed', date: new Date().toISOString().slice(0, 10), done: true },
        { step: 'BIS Quality & HUID Verification', date: 'Scheduled', done: false },
        { step: 'Insured Armoured Dispatch', date: 'Pending', done: false },
        { step: 'Delivered with Signature', date: 'Pending', done: false },
      ],
      createdAt: new Date().toISOString(),
    }

    const newPayment = {
      id: `PAY-${Date.now().toString().slice(-5)}`,
      orderNumber,
      customerId,
      customerName,
      amount: total,
      method: paymentMethod,
      gatewayRef: `RSG_${Date.now().toString().slice(-7)}`,
      status: paymentMethod.includes('Cash') ? 'Pending' : 'Settled',
      date: new Date().toISOString().slice(0, 10),
    }

    // Deduct stock
    setProducts((prev) =>
      prev.map((prod) => {
        const bought = cart
          .filter((i) => i.productId === prod.id)
          .reduce((s, i) => s + i.quantity, 0)
        return bought ? { ...prod, stock: Math.max(0, prod.stock - bought) } : prod
      })
    )

    setOrders((prev) => [newOrder, ...prev])
    setPayments((prev) => [newPayment, ...prev])
    setCustomers((prev) => {
      const exists = prev.some((c) => c.uid === customerId || c.email === customerEmail)
      if (exists) {
        return prev.map((c) =>
          c.uid === customerId || c.email === customerEmail
            ? {
                ...c,
                totalOrders: (c.totalOrders || 0) + 1,
                totalSpent: (c.totalSpent || 0) + total,
                loyaltyPoints: (c.loyaltyPoints || 0) + Math.round(total / 200),
              }
            : c
        )
      }
      return [
        {
          id: customerId,
          uid: customerId,
          name: customerName,
          email: customerEmail,
          phone: customerPhone,
          tier: 'Silver Patron',
          loyaltyPoints: Math.round(total / 200),
          totalOrders: 1,
          totalSpent: total,
          city: shippingAddress.city,
          joinedAt: new Date().toISOString().slice(0, 10),
        },
        ...prev,
      ]
    })

    await Promise.allSettled([
      upsertDocument('orders', orderId, newOrder),
      upsertDocument('payments', newPayment.id, newPayment),
    ])

    clearCart()
    notify(`Order ${orderNumber} confirmed!`)
    return newOrder
  }

  // Admin & Storefront CRUD Helpers
  const addProduct = (productInput) => {
    const id = `rsg-${Date.now()}`
    const newProduct = {
      ...productInput,
      id,
      slug: slugify(productInput.name) + '-' + id.slice(-4),
      rating: 5.0,
      reviewCount: 1,
    }
    setProducts((prev) => [newProduct, ...prev])
    upsertDocument('products', id, newProduct).catch(() => {})
    notify(`${newProduct.name} published to catalog.`)
    return newProduct
  }

  const updateProduct = (id, updates) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)))
    upsertDocument('products', id, updates).catch(() => {})
    notify('Product details updated.')
  }

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
    removeDocument('products', id).catch(() => {})
    notify('Product removed from catalog.', 'info')
  }

  const updateStock = (id, stock) => {
    const safeStock = Math.max(0, Number(stock) || 0)
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, stock: safeStock } : p)))
    upsertDocument('inventory', id, { productId: id, stock: safeStock }).catch(() => {})
    notify('Inventory stock level updated.')
  }

  const addCategory = (cat) => {
    const slug = slugify(cat.name)
    const item = {
      id: `cat-${Date.now()}`,
      ...cat,
      slug,
      route: `/category/${slug}`,
      active: true,
    }
    setCategories((prev) => [...prev, item])
    upsertDocument('categories', item.id, item).catch(() => {})
    notify(`Category "${item.name}" created.`)
  }

  const updateCategory = (id, updates) => {
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)))
    upsertDocument('categories', id, updates).catch(() => {})
    notify('Category updated.')
  }

  const deleteCategory = (id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id))
    removeDocument('categories', id).catch(() => {})
    notify('Category deleted.', 'info')
  }

  const addBanner = (banner) => {
    const item = { id: `ban-${Date.now()}`, active: true, ...banner }
    setBanners((prev) => [item, ...prev])
    upsertDocument('banners', item.id, item).catch(() => {})
    notify('Promotional banner added.')
  }

  const updateBanner = (id, updates) => {
    setBanners((prev) => prev.map((b) => (b.id === id ? { ...b, ...updates } : b)))
    upsertDocument('banners', id, updates).catch(() => {})
    notify('Banner updated.')
  }

  const deleteBanner = (id) => {
    setBanners((prev) => prev.filter((b) => b.id !== id))
    removeDocument('banners', id).catch(() => {})
    notify('Banner deleted.', 'info')
  }

  const addCoupon = (coupon) => {
    const item = { id: `cpn-${Date.now()}`, active: true, ...coupon, code: coupon.code.toUpperCase() }
    setCoupons((prev) => [item, ...prev])
    upsertDocument('coupons', item.id, item).catch(() => {})
    notify(`Coupon ${item.code} created.`)
  }

  const toggleCoupon = (id) => {
    setCoupons((prev) => prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c)))
    notify('Coupon status updated.')
  }

  const deleteCoupon = (id) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id))
    removeDocument('coupons', id).catch(() => {})
    notify('Coupon deleted.', 'info')
  }

  const updateOrderStatus = (id, status) => {
    const stageOrder = ['Confirmed', 'Quality Check', 'In Transit', 'Delivered']
    const stageIdx = stageOrder.indexOf(status)
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== id) return o
        const timeline = (o.timeline || []).map((t, idx) => ({
          ...t,
          done: stageIdx >= 0 ? idx <= stageIdx : t.done,
        }))
        return { ...o, status, timeline }
      })
    )
    upsertDocument('orders', id, { status }).catch(() => {})
    notify(`Order updated to ${status}.`)
  }

  const updatePaymentStatus = (id, status) => {
    setPayments((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)))
    upsertDocument('payments', id, { status }).catch(() => {})
    notify(`Payment marked as ${status}.`)
  }

  const bookAppointment = (data) => {
    const item = {
      id: `APT-${Math.floor(100 + Math.random() * 900)}`,
      status: 'Confirmed',
      ...data,
    }
    setAppointments((prev) => [item, ...prev])
    upsertDocument('appointments', item.id, item).catch(() => {})
    notify(`Appointment ${item.id} booked!`)
    return item
  }

  const updateAppointmentStatus = (id, status) => {
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)))
    upsertDocument('appointments', id, { status }).catch(() => {})
    notify(`Appointment ${id} marked ${status}.`)
  }

  const addEmployee = (emp) => {
    const item = {
      id: `emp-${Date.now()}`,
      uid: `admin-${Date.now()}`,
      active: true,
      joinedAt: new Date().toISOString().slice(0, 10),
      ...emp,
    }
    setEmployees((prev) => [...prev, item])
    upsertDocument('employees', item.id, item).catch(() => {})
    upsertDocument('admins', item.uid, {
      name: item.name,
      email: item.email,
      role: item.role,
      active: item.active,
    }).catch(() => {})
    notify(`Staff member ${item.name} added.`)
  }

  const toggleEmployeeStatus = (id) => {
    setEmployees((prev) => prev.map((e) => (e.id === id ? { ...e, active: !e.active } : e)))
    notify('Employee access status updated.')
  }

  const deleteEmployee = (id) => {
    setEmployees((prev) => prev.filter((e) => e.id !== id))
    removeDocument('employees', id).catch(() => {})
    notify('Employee removed.', 'info')
  }

  const updateSettings = (nextSettings) => {
    setSettings((prev) => ({ ...prev, ...nextSettings }))
    upsertDocument('settings', 'storefront', nextSettings).catch(() => {})
    notify('Storefront & metal rate settings saved.')
  }

  const issueGiftCard = (cardData) => {
    const code = `RSG-GIFT-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`
    const card = {
      id: `gc-${Date.now()}`,
      code,
      ...cardData,
      issuedAt: new Date().toISOString().slice(0, 10),
    }
    setGiftCards((prev) => [card, ...prev])
    notify(`Gift card ${code} issued!`)
    return card
  }

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0)
  const cartSubtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0)

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        banners,
        coupons,
        customers,
        orders,
        payments,
        appointments,
        employees,
        settings,
        cart,
        cartCount,
        cartSubtotal,
        wishlist,
        giftCards,
        customerUser,
        adminUser,
        toast,
        isFirebaseConfigured,
        notify,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isInWishlist,
        register,
        login,
        logout,
        updateCustomerProfile,
        loginAdmin,
        loginSandboxDemoAdmin,
        logoutAdmin,
        validateCoupon,
        placeOrder,
        addProduct,
        updateProduct,
        deleteProduct,
        updateStock,
        addCategory,
        updateCategory,
        deleteCategory,
        addBanner,
        updateBanner,
        deleteBanner,
        addCoupon,
        toggleCoupon,
        deleteCoupon,
        updateOrderStatus,
        updatePaymentStatus,
        bookAppointment,
        updateAppointmentStatus,
        addEmployee,
        toggleEmployeeStatus,
        deleteEmployee,
        updateSettings,
        issueGiftCard,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
