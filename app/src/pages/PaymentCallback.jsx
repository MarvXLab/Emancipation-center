import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import axios from 'axios'

export default function PaymentCallback() {
  const [params]  = useSearchParams()
  const [status, setStatus] = useState('verifying') // verifying | success | failed

  const orderId = params.get('order')
  const ref     = params.get('reference') || params.get('trxref')

  useEffect(() => {
    if (!ref || !orderId) { setStatus('failed'); return }

    axios.post('/api/orders/verify', { reference: ref, orderId })
      .then(() => setStatus('success'))
      .catch(() => setStatus('failed'))
  }, [ref, orderId])

  if (status === 'verifying') {
    return (
      <main className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white font-medium">Verifying your payment...</p>
          <p className="text-muted text-sm mt-1">Please wait, do not close this page</p>
        </div>
      </main>
    )
  }

  if (status === 'success') {
    return (
      <main className="min-h-screen bg-bg flex items-center justify-center px-4">
        <div className="text-center max-w-sm">
          <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center mx-auto mb-5">
            <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-white text-2xl font-bold mb-2">Payment Successful!</h1>
          <p className="text-muted text-sm mb-2">Your order <span className="text-gold font-semibold">#{orderId}</span> has been confirmed.</p>
          <p className="text-muted text-xs mb-8">We will process your delivery shortly. Check your orders for updates.</p>
          <div className="flex flex-col gap-3">
            <Link to="/my-orders" className="btn-gold text-center">View My Orders</Link>
            <Link to="/books" className="btn-ghost text-center">Continue Shopping</Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-bg flex items-center justify-center px-4">
      <div className="text-center max-w-sm">
        <div className="w-16 h-16 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center mx-auto mb-5">
          <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </div>
        <h1 className="text-white text-2xl font-bold mb-2">Payment Failed</h1>
        <p className="text-muted text-sm mb-8">We could not verify your payment. If money was deducted, it will be refunded within 24 hours.</p>
        <div className="flex flex-col gap-3">
          <Link to="/checkout" className="btn-gold text-center">Try Again</Link>
          <Link to="/my-orders" className="btn-ghost text-center">View Orders</Link>
        </div>
      </div>
    </main>
  )
}
