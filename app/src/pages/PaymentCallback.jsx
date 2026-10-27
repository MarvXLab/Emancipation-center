import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import axios from 'axios'
import OrderSuccess from './OrderSuccess'

function AutoAdvance({ onDone, delay }) {
  useEffect(() => {
    const t = setTimeout(onDone, delay)
    return () => clearTimeout(t)
  }, [])
  return null
}

export default function PaymentCallback() {
  const [params] = useSearchParams()
  const [status, setStatus]       = useState('verifying')
  const [orderData, setOrderData] = useState(null)
  const [showSuccess, setShowSuccess] = useState(false)

  const orderId = params.get('order')
  // Paystack sends the order ID as 'reference' — we also accept 'trxref' as fallback
  // If neither matches, fall back to orderId itself since that's what we passed to Paystack
  const ref = params.get('reference') || params.get('trxref') || orderId

  useEffect(() => {
    if (!orderId) { setStatus('failed'); return }

    const attempt = (tries) => {
      // Always send orderId as reference — the order ID IS the Paystack reference
      axios.post('/api/orders/verify', { reference: orderId, orderId })
        .then((res) => {
          setOrderData(res.data?.order || null)
          setStatus('success')
        })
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
      <main className="min-h-screen bg-[#0B0C1A] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-12 h-12 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-5" />
          <p className="text-white font-semibold text-lg">Verifying your payment</p>
          <p className="text-gray-400 text-sm mt-2">This may take up to 30 seconds. Please do not close this page.</p>
        </div>
      </main>
    )
  }

  if (status === 'success' && showSuccess) {
    return <OrderSuccess form={orderData?.form} total={orderData?.total} orderId={orderId} />
  }

  if (status === 'success') {
    return (
      <main className="min-h-screen bg-[#0B0C1A] flex items-center justify-center px-4">
        <div className="text-center">
          {/* Animated success checkmark SVG */}
          <div
            className="mx-auto mb-6"
            style={{ animation: 'popIn 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards', opacity: 0 }}
          >
            <svg viewBox="0 0 120 120" width="120" height="120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="60" cy="60" r="56" stroke="#F5C842" strokeWidth="2" opacity="0.2" />
              <circle cx="60" cy="60" r="46" fill="#F5C842" fillOpacity="0.1" stroke="#F5C842" strokeWidth="2.5" />
              <path
                d="M38 62 L52 76 L82 44"
                stroke="#F5C842"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ animation: 'drawCheck 0.5s ease 0.4s forwards', strokeDasharray: 60, strokeDashoffset: 60 }}
              />
            </svg>
          </div>

          <div style={{ animation: 'fadeSlideUp 0.5s ease 0.3s forwards', opacity: 0 }}>
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-gold text-xs font-bold uppercase tracking-widest">Payment Successful</span>
            </div>
            <h1 className="text-white text-2xl font-extrabold mb-2">Payment Confirmed!</h1>
            <p className="text-gray-400 text-sm">Preparing your order details...</p>
          </div>

          <div className="flex items-center justify-center gap-1.5 mt-6" style={{ animation: 'fadeSlideUp 0.5s ease 0.5s forwards', opacity: 0 }}>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-gold"
                style={{ animation: `bounce 1s ease ${i * 0.15}s infinite` }}
              />
            ))}
          </div>

          {/* Auto-advance to shipment animation after 2.8s */}
          <AutoAdvance onDone={() => setShowSuccess(true)} delay={2800} />
        </div>

        <style>{`
          @keyframes popIn {
            0%   { transform: scale(0.3); opacity: 0; }
            70%  { transform: scale(1.1); }
            100% { transform: scale(1);   opacity: 1; }
          }
          @keyframes drawCheck {
            to { stroke-dashoffset: 0; }
          }
          @keyframes fadeSlideUp {
            from { opacity: 0; transform: translateY(16px); }
            to   { opacity: 1; transform: translateY(0); }
          }
          @keyframes bounce {
            0%, 80%, 100% { transform: translateY(0); }
            40%           { transform: translateY(-8px); }
          }
        `}</style>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#0B0C1A] flex items-center justify-center px-4">
      <div className="text-center max-w-sm w-full">
        <div
          className="mx-auto mb-6"
          style={{ width: 120, animation: 'fadeSlideUp 0.6s ease forwards', opacity: 0 }}
        >
          <img
            src="/credit-card.png"
            alt="Payment failed"
            className="w-full h-auto"
            style={{ filter: 'brightness(1.4) saturate(0.6)' }}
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
          <p className="text-muted text-sm mb-2">
            We could not verify your payment. If money was deducted from your account, it will be refunded within 24 hours.
          </p>
          <p className="text-muted text-xs mb-8">
            Transaction reference: <span className="text-white font-mono">{orderId}</span>
          </p>
        </div>

        <div
          className="flex flex-col gap-3"
          style={{ animation: 'fadeSlideUp 0.6s ease 0.35s forwards', opacity: 0 }}
        >
          <Link to="/my-orders" className="btn-gold text-center">View Orders and File Complaint</Link>
          <Link to="/books" className="btn-ghost text-center">Try Again</Link>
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
