import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import axios from 'axios'

export default function PaymentCallback() {
  const [params] = useSearchParams()
  const [status, setStatus] = useState('verifying')

  const orderId = params.get('order')
  const ref     = params.get('reference') || params.get('trxref')

  useEffect(() => {
    if (!ref || !orderId) { setStatus('failed'); return }

    const token = localStorage.getItem('cac_token')
    const headers = token ? { Authorization: `Bearer ${token}` } : {}

    // Render free tier cold-starts in ~30s. Retry up to 5 times with 8s gaps
    // before giving up so a sleeping server doesn't show a false payment failure.
    const attempt = (tries) => {
      axios.post('/api/orders/verify', { reference: ref, orderId }, { headers })
        .then(() => setStatus('success'))
        .catch((err) => {
          const isNetworkError = !err.response
          if (isNetworkError && tries > 1) {
            setTimeout(() => attempt(tries - 1), 8000)
          } else {
            setStatus('failed')
          }
        })
    }

    attempt(5)
  }, [ref, orderId])

  if (status === 'verifying') {
    return (
      <main className="min-h-screen bg-bg flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-5" />
          <p className="text-white font-semibold text-lg">Verifying your payment</p>
          <p className="text-muted text-sm mt-2">This may take up to 30 seconds. Please do not close this page.</p>
        </div>
      </main>
    )
  }

  if (status === 'success') {
    return (
      <main className="min-h-screen bg-bg flex items-center justify-center px-4">
        <div className="text-center max-w-sm w-full">
          {/* Animated illustration */}
          <div
            className="mx-auto mb-6"
            style={{
              width: 220,
              animation: 'fadeSlideUp 0.6s ease forwards',
              opacity: 0,
            }}
          >
            <img
              src="/undraw_adding-funds_gpjb.svg"
              alt="Payment successful"
              className="w-full h-auto"
              style={{ filter: 'hue-rotate(200deg) saturate(1.4) brightness(1.1)' }}
            />
          </div>

          <div style={{ animation: 'fadeSlideUp 0.6s ease 0.2s forwards', opacity: 0 }}>
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-green-400 text-xs font-bold uppercase tracking-widest">Payment Confirmed</span>
            </div>
            <h1 className="text-white text-2xl font-extrabold mb-2">Order Placed!</h1>
            <p className="text-muted text-sm mb-1">
              Your order <span className="text-gold font-semibold">#{orderId}</span> has been confirmed.
            </p>
            <p className="text-muted text-xs mb-8">We will process your delivery shortly. Check your orders for updates.</p>
          </div>

          <div
            className="flex flex-col gap-3"
            style={{ animation: 'fadeSlideUp 0.6s ease 0.35s forwards', opacity: 0 }}
          >
            <Link to="/my-orders" className="btn-gold text-center">View My Orders</Link>
            <Link to="/books" className="btn-ghost text-center">Continue Shopping</Link>
          </div>
        </div>

        <style>{`
          @keyframes fadeSlideUp {
            from { opacity: 0; transform: translateY(16px); }
            to   { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-bg flex items-center justify-center px-4">
      <div className="text-center max-w-sm w-full">
        <div
          className="mx-auto mb-6"
          style={{
            width: 120,
            animation: 'fadeSlideUp 0.6s ease forwards',
            opacity: 0,
          }}
        >
          <img
            src="/credit-card.png"
            alt="Payment failed"
            className="w-full h-auto"
            style={{ filter: 'grayscale(0.3) brightness(0.8)', opacity: 0.85 }}
          />
        </div>

        <div style={{ animation: 'fadeSlideUp 0.6s ease 0.2s forwards', opacity: 0 }}>
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <span className="text-red-400 text-xs font-bold uppercase tracking-widest">Payment Failed</span>
          </div>
          <h1 className="text-white text-2xl font-extrabold mb-2">Something went wrong</h1>
          <p className="text-muted text-sm mb-8">
            We could not verify your payment. If money was deducted from your account, it will be refunded within 24 hours.
          </p>
        </div>

        <div
          className="flex flex-col gap-3"
          style={{ animation: 'fadeSlideUp 0.6s ease 0.35s forwards', opacity: 0 }}
        >
          <Link to="/books" className="btn-gold text-center">Try Again</Link>
          <Link to="/my-orders" className="btn-ghost text-center">View Orders</Link>
        </div>
      </div>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  )
}
