import { Routes, Route, Navigate } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import { useAppStore } from './store/useAppStore'
import AppLayout from './layouts/AppLayout'
import { PageLoader } from './components/SkeletonLoader'

const SplashPage = lazy(() => import('./pages/SplashPage'))
const LoginPage = lazy(() => import('./pages/LoginPage'))
const OtpPage = lazy(() => import('./pages/OtpPage'))
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'))
const SipPage = lazy(() => import('./pages/SipPage'))
const ShopPage = lazy(() => import('./pages/ShopPage'))
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'))
const PaymentPage = lazy(() => import('./pages/PaymentPage'))
const ProcessingPage = lazy(() => import('./pages/ProcessingPage'))
const SuccessPage = lazy(() => import('./pages/SuccessPage'))
const ProfilePage = lazy(() => import('./pages/ProfilePage'))

const SmsPermissionPage = lazy(() => import('./pages/SmsPermissionPage'))
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'))
const ProofOfSafetyPage = lazy(() => import('./pages/ProofOfSafetyPage'))

const AdminDashboard = lazy(() => import('./pages/AdminDashboard'))
const ProtectedRoute = lazy(() => import('./components/ProtectedRoute'))

export default function App() {
  const initPriceEngine = useAppStore(s => s.initPriceEngine)
  const initAuthListener = useAppStore(s => s.initAuthListener)

  // Start real-time price engine on mount
  useEffect(() => {
    initAuthListener()
    const stop = initPriceEngine()
    return () => stop()
  }, [initPriceEngine, initAuthListener])

  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<SplashPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/otp" element={<OtpPage />} />
          
          {/* Protected Routes */}
          <Route path="/sms" element={<ProtectedRoute><SmsPermissionPage /></ProtectedRoute>} />
          <Route path="/portfolio" element={<ProtectedRoute><PortfolioPage /></ProtectedRoute>} />
          <Route path="/sip" element={<ProtectedRoute><SipPage /></ProtectedRoute>} />
          <Route path="/shop" element={<ProtectedRoute><ShopPage /></ProtectedRoute>} />
          <Route path="/product/:id" element={<ProtectedRoute><ProductDetailPage /></ProtectedRoute>} />
          <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
          <Route path="/payment" element={<ProtectedRoute><PaymentPage /></ProtectedRoute>} />
          <Route path="/processing" element={<ProtectedRoute><ProcessingPage /></ProtectedRoute>} />
          <Route path="/success" element={<ProtectedRoute><SuccessPage /></ProtectedRoute>} />
          <Route path="/proof" element={<ProtectedRoute><ProofOfSafetyPage /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          
          {/* Admin Route */}
          <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
