import { useEffect } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import Layout from './components/Layout'
import { StoreProvider, useStore } from './context/StoreContext'

// Customer Pages
import HomePage from './pages/customer/HomePage'
import CatalogPage from './pages/customer/CatalogPage'
import ProductDetailPage from './pages/customer/ProductDetailPage'
import { CartPage, CheckoutPage, OrderConfirmationPage, WishlistPage } from './pages/customer/ShoppingPages'
import { CustomerLoginPage, CustomerRegisterPage } from './pages/customer/AuthPages'
import { MyAccountPage, MyOrdersPage, OrderTrackingPage } from './pages/customer/AccountPages'
import { AboutUsPage, BookAppointmentPage, ContactUsPage, OurStoryPage, StoreLocatorPage } from './pages/customer/BrandPages'
import {
  CareGuidePage,
  ExchangePolicyPage,
  FAQsPage,
  PrivacyPolicyPage,
  ReturnPolicyPage,
  ShippingPolicyPage,
  SizeGuidePage,
  TermsPage,
} from './pages/customer/GuidesAndPoliciesPage'
import { BlogDetailsPage, BlogPage, GiftCardsPage, OffersPage } from './pages/customer/EditorialCommercePages'

// Admin Pages
import { AdminDashboardPage, AdminLoginPage } from './pages/admin/AdminAuthAndDashboard'
import {
  AdminCategoriesPage,
  AdminInventoryPage,
  AdminProductFormPage,
  AdminProductsPage,
} from './pages/admin/AdminCatalogPages'
import {
  AdminBannersPage,
  AdminCouponsPage,
  AdminCustomersPage,
  AdminOrdersPage,
  AdminPaymentsPage,
} from './pages/admin/AdminOperationsPages'
import {
  AdminAppointmentsPage,
  AdminEmployeesPage,
  AdminReportsPage,
  AdminSettingsPage,
} from './pages/admin/AdminGovernancePages'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function DynamicCategoryRoute() {
  const { categorySlug } = useParams()
  const { categories } = useStore()
  const matched = categories.find((c) => c.slug === categorySlug)
  if (matched) {
    return (
      <CatalogPage
        title={`${matched.name} Jewellery`}
        eyebrow="MAIN CATEGORY"
        subtitle={matched.description}
        presetMetal={matched.name}
      />
    )
  }
  const label = categorySlug?.replace(/-/g, ' ') || 'Jewellery'
  return (
    <CatalogPage
      title={label}
      eyebrow="SUBCATEGORY CURATION"
      subtitle={`Explore our certified ${label} creations.`}
    />
  )
}

function NotFoundPage() {
  return (
    <Layout>
      <div className="container section-pad" style={{ textAlign: 'center' }}>
        <span className="eyebrow">404 · PAGE NOT FOUND</span>
        <h1>This Vault Page Could Not Be Located</h1>
        <p>Return to our flagship showcase or explore all RUDRAKSH SILVER &amp; GOLD jewellery.</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Link to="/" className="btn btn-primary">Return Home</Link>
          <Link to="/jewellery" className="btn btn-outline">All Jewellery</Link>
        </div>
      </div>
    </Layout>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* 1. Home */}
          <Route path="/" element={<HomePage />} />

          {/* 2–3. Brand */}
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/our-story" element={<OurStoryPage />} />

          {/* 4–11. Collections (Gold & Diamond Only) */}
          <Route
            path="/jewellery"
            element={
              <CatalogPage
                title="All Gold & Diamond Jewellery"
                eyebrow="COMPLETE VAULT"
                subtitle="Exclusively curated 22K & 18K BIS hallmarked gold and IGI-certified natural diamond jewellery."
              />
            }
          />
          <Route
            path="/collections/gold"
            element={
              <CatalogPage
                title="Gold Jewellery"
                eyebrow="22K (916) & 18K (750) BIS HALLMARKED"
                subtitle="Heirloom temple necklaces, sculpted hoops, kadas, and daily 22K gold chains."
                presetMetal="Gold"
              />
            }
          />
          <Route path="/collections/silver" element={<Navigate to="/jewellery" replace />} />
          <Route
            path="/collections/diamond"
            element={
              <CatalogPage
                title="Diamond Jewellery"
                eyebrow="IGI VVS-EF CERTIFIED"
                subtitle="Precision-cut natural diamonds set in 18K gold for timeless brilliance."
                presetMetal="Diamond"
              />
            }
          />
          <Route path="/collections/platinum" element={<Navigate to="/jewellery" replace />} />
          <Route path="/collections/bridal" element={<Navigate to="/jewellery" replace />} />
          <Route path="/collections/new-arrivals" element={<Navigate to="/jewellery" replace />} />
          <Route path="/collections/bestsellers" element={<Navigate to="/jewellery" replace />} />

          {/* 12–22. Subcategory Routes (mapped to exact Gold & Diamond subcategories) */}
          <Route path="/category/rings" element={<CatalogPage title="Rings" eyebrow="GOLD & DIAMOND RINGS" presetCategory="Ring" />} />
          <Route path="/category/earrings" element={<CatalogPage title="Earrings" eyebrow="GOLD & DIAMOND EARRINGS" presetCategory="Earring" />} />
          <Route path="/category/necklaces" element={<CatalogPage title="Necklaces" eyebrow="GOLD & DIAMOND NECKLACES" presetCategory="Necklace" />} />
          <Route path="/category/pendants" element={<CatalogPage title="Pendant & Chain" eyebrow="GOLD & DIAMOND PENDANT & CHAIN" presetCategory="Pendant & Chain" />} />
          <Route path="/category/bangles" element={<CatalogPage title="Bracelets & Bangles" eyebrow="GOLD & DIAMOND BRACELETS" presetCategory="Bracelet" />} />
          <Route path="/category/bracelets" element={<CatalogPage title="Bracelets" eyebrow="GOLD & DIAMOND BRACELETS" presetCategory="Bracelet" />} />
          <Route path="/category/chains" element={<CatalogPage title="Pendant & Chain" eyebrow="GOLD & DIAMOND PENDANT & CHAIN" presetCategory="Pendant & Chain" />} />
          <Route path="/category/mangalsutras" element={<CatalogPage title="Pendant & Chain" eyebrow="GOLD & DIAMOND PENDANT & CHAIN" presetCategory="Pendant & Chain" />} />
          <Route path="/category/nose-pins" element={<CatalogPage title="Earrings & Studs" eyebrow="GOLD & DIAMOND EARRINGS" presetCategory="Earring" />} />
          <Route path="/category/anklets" element={<CatalogPage title="Gold Anklets" eyebrow="22K GOLD ANKLETS ONLY" presetMetal="Gold" presetCategory="Anklet" />} />
          <Route path="/category/jewellery-sets" element={<CatalogPage title="Necklaces & Suites" eyebrow="GOLD & DIAMOND NECKLACES" presetCategory="Necklace" />} />
          <Route path="/category/:categorySlug" element={<DynamicCategoryRoute />} />

          {/* 23–28. Product Details, Search & Commerce */}
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/search" element={<CatalogPage title="Search Results" eyebrow="SEARCH VAULT" isSearchPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />

          {/* 29–33. Customer Auth & Account */}
          <Route path="/register" element={<CustomerRegisterPage />} />
          <Route path="/login" element={<CustomerLoginPage />} />
          <Route path="/account" element={<MyAccountPage />} />
          <Route path="/account/orders" element={<MyOrdersPage />} />
          <Route path="/track-order" element={<OrderTrackingPage />} />
          <Route path="/track-order/:orderNumber" element={<OrderTrackingPage />} />

          {/* 34–44. Contact, Stores, Appointments, Guides & Policies */}
          <Route path="/contact" element={<ContactUsPage />} />
          <Route path="/stores" element={<StoreLocatorPage />} />
          <Route path="/book-appointment" element={<BookAppointmentPage />} />
          <Route path="/faqs" element={<FAQsPage />} />
          <Route path="/care-guide" element={<CareGuidePage />} />
          <Route path="/size-guide" element={<SizeGuidePage />} />
          <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
          <Route path="/return-policy" element={<ReturnPolicyPage />} />
          <Route path="/exchange-policy" element={<ExchangePolicyPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />

          {/* 45–48. Blog, Gift Cards & Offers */}
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogDetailsPage />} />
          <Route path="/gift-cards" element={<GiftCardsPage />} />
          <Route path="/offers" element={<OffersPage />} />

          {/* 49–64. Admin Panel */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/products" element={<AdminProductsPage />} />
          <Route path="/admin/products/new" element={<AdminProductFormPage mode="create" />} />
          <Route path="/admin/products/edit/:id" element={<AdminProductFormPage mode="edit" />} />
          <Route path="/admin/categories" element={<AdminCategoriesPage />} />
          <Route path="/admin/inventory" element={<AdminInventoryPage />} />
          <Route path="/admin/customers" element={<AdminCustomersPage />} />
          <Route path="/admin/orders" element={<AdminOrdersPage />} />
          <Route path="/admin/payments" element={<AdminPaymentsPage />} />
          <Route path="/admin/coupons" element={<AdminCouponsPage />} />
          <Route path="/admin/banners" element={<AdminBannersPage />} />
          <Route path="/admin/appointments" element={<AdminAppointmentsPage />} />
          <Route path="/admin/reports" element={<AdminReportsPage />} />
          <Route path="/admin/employees" element={<AdminEmployeesPage />} />
          <Route path="/admin/settings" element={<AdminSettingsPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  )
}
