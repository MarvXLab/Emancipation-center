import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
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
const AdminDashboard   = lazy(() => import('./pages/admin/AdminDashboard'))
const AdminBooks       = lazy(() => import('./pages/admin/AdminBooks'))
const AdminAppointments = lazy(() => import('./pages/admin/AdminAppointments'))

function PageLoader() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="min-h-screen bg-bg flex flex-col">
          <Navbar />
          <div className="flex-1">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/live" element={<LiveChurch />} />
                <Route path="/appointments" element={<Appointments />} />
                <Route path="/programs" element={<Programs />} />
                <Route path="/signin" element={<SignIn />} />
                <Route path="/create-account" element={<CreateAccount />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/cookies" element={<Cookies />} />

                <Route path="/books" element={
                  <ProtectedRoute><Books /></ProtectedRoute>
                } />
                <Route path="/checkout" element={
                  <ProtectedRoute><Checkout /></ProtectedRoute>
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
              </Routes>
            </Suspense>
          </div>
          <Footer />
          <CookieBanner />
        </div>
      </AuthProvider>
    </BrowserRouter>
  )
}
