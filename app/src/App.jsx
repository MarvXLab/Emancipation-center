import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ToastProvider } from './components/Toast'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import CookieBanner from './components/CookieBanner'

const Home             = lazy(() => import('./pages/Home'))
const LiveChurch       = lazy(() => import('./pages/LiveChurch'))
const Books            = lazy(() => import('./pages/Books'))
const Checkout         = lazy(() => import('./pages/Checkout'))
const Appointments     = lazy(() => import('./pages/Appointments'))
const Programs         = lazy(() => import('./pages/Programs'))
const SignIn           = lazy(() => import('./pages/SignIn'))
const CreateAccount    = lazy(() => import('./pages/CreateAccount'))
const Terms            = lazy(() => import('./pages/Terms'))
const Privacy          = lazy(() => import('./pages/Privacy'))
const Cookies          = lazy(() => import('./pages/Cookies'))
const MyOrders         = lazy(() => import('./pages/MyOrders'))
const AdminDashboard   = lazy(() => import('./pages/admin/AdminDashboard'))
const AdminBooks       = lazy(() => import('./pages/admin/AdminBooks'))
const AdminAppointments = lazy(() => import('./pages/admin/AdminAppointments'))
const AdminLive        = lazy(() => import('./pages/admin/AdminLive'))
const AdminEvents      = lazy(() => import('./pages/admin/AdminEvents'))
const AdminOrders      = lazy(() => import('./pages/admin/AdminOrders'))
const PaymentCallback = lazy(() => import('./pages/PaymentCallback'))
const Watch            = lazy(() => import('./pages/Watch'))

function PageLoader() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

function AppShell() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <Navbar />
      <div className="flex-1 md:pb-0 pb-24">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/live" element={<LiveChurch />} />
            <Route path="/watch" element={<Watch />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/create-account" element={<CreateAccount />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/cookies" element={<Cookies />} />

            <Route path="/payment-callback" element={<PaymentCallback />} />
            <Route path="/books" element={
              <ProtectedRoute><Books /></ProtectedRoute>
            } />
            <Route path="/checkout" element={
              <ProtectedRoute><Checkout /></ProtectedRoute>
            } />
            <Route path="/my-orders" element={
              <ProtectedRoute><MyOrders /></ProtectedRoute>
            } />

            <Route path="/admin" element={
              <ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>
            } />
            <Route path="/admin/books" element={
              <ProtectedRoute adminOnly><AdminBooks /></ProtectedRoute>
            } />
            <Route path="/admin/appointments" element={
              <ProtectedRoute adminOnly><AdminAppointments /></ProtectedRoute>
            } />
            <Route path="/admin/live" element={
              <ProtectedRoute adminOnly><AdminLive /></ProtectedRoute>
            } />
            <Route path="/admin/events" element={
              <ProtectedRoute adminOnly><AdminEvents /></ProtectedRoute>
            } />
            <Route path="/admin/orders" element={
              <ProtectedRoute adminOnly><AdminOrders /></ProtectedRoute>
            } />
          </Routes>
        </Suspense>
      </div>
      {isHome && <Footer />}
      <CookieBanner />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <AppShell />
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
