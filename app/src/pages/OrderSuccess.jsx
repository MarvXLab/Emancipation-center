import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

// Animation stages: 0=book flying, 1=box folding, 2=truck driving, 3=success+tracking
const STAGES = ['book', 'box', 'truck', 'done']

export default function OrderSuccess({ form, total }) {
  const [stage, setStage] = useState(0)
  const [truckPos, setTruckPos] = useState(0)
  const [dotStep, setDotStep] = useState(0)

  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(1), 1200),
      setTimeout(() => setStage(2), 2400),
      setTimeout(() => setStage(3), 4200),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  // Animate truck across screen
  useEffect(() => {
    if (stage !== 2) return
    let pos = 0
    const iv = setInterval(() => {
      pos += 2
      setTruckPos(pos)
      if (pos >= 110) clearInterval(iv)
    }, 18)
    return () => clearInterval(iv)
  }, [stage])

  // Animate tracking dots
  useEffect(() => {
    if (stage !== 3) return
    const iv = setInterval(() => setDotStep((p) => (p + 1) % 4), 600)
    return () => clearInterval(iv)
  }, [stage])

  const trackingSteps = [
    { label: 'Order Confirmed',   done: true,  icon: '✓' },
    { label: 'Being Packaged',    done: true,  icon: '📦' },
    { label: 'Out for Delivery',  done: false, icon: '🚚' },
    { label: 'Delivered',         done: false, icon: '🏠' },
  ]

  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center px-4 pt-14">

      {/* ── Stage 0: Book flying into box ── */}
      {stage === 0 && (
        <div className="flex flex-col items-center gap-6">
          <div className="relative w-48 h-48">
            {/* Box base */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-16 bg-gold rounded-b-xl border-2 border-gold-dark flex items-end justify-center pb-2">
              <span className="text-bg text-xs font-bold">CAC</span>
            </div>
            {/* Box open flaps */}
            <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-24 flex justify-between">
              <div className="w-11 h-6 bg-gold border border-gold-dark rounded-tl-lg origin-bottom-left"
                style={{ transform: 'rotateX(-40deg)', transformStyle: 'preserve-3d' }} />
              <div className="w-11 h-6 bg-gold border border-gold-dark rounded-tr-lg origin-bottom-right"
                style={{ transform: 'rotateX(-40deg)', transformStyle: 'preserve-3d' }} />
            </div>
            {/* Book flying in */}
            <div className="absolute animate-[bookFly_1.1s_ease-in_forwards]"
              style={{ top: 0, left: '50%', transform: 'translateX(-50%)' }}>
              <div className="w-12 h-16 bg-[#1a2a6c] rounded-lg border-2 border-gold shadow-lg flex items-center justify-center">
                <span className="text-gold text-xs font-bold rotate-90">BOOK</span>
              </div>
            </div>
          </div>
          <p className="text-white font-semibold text-sm animate-pulse">Packing your order...</p>
        </div>
      )}

      {/* ── Stage 1: Box folding closed ── */}
      {stage === 1 && (
        <div className="flex flex-col items-center gap-6">
          <div className="relative w-48 h-48 flex items-center justify-center">
            <div className="w-24 h-20 bg-gold rounded-xl border-2 border-gold-dark flex items-center justify-center shadow-2xl
              animate-[boxClose_0.8s_ease-out_forwards]">
              <div className="text-center">
                <div className="text-bg text-2xl">📦</div>
                <span className="text-bg text-xs font-bold">CAC</span>
              </div>
            </div>
          </div>
          <p className="text-white font-semibold text-sm animate-pulse">Sealing the box...</p>
        </div>
      )}

      {/* ── Stage 2: Truck driving off ── */}
      {stage === 2 && (
        <div className="flex flex-col items-center gap-6 w-full max-w-sm overflow-hidden">
          <div className="relative w-full h-32 bg-[#13142A] rounded-2xl border border-border overflow-hidden">
            {/* Road */}
            <div className="absolute bottom-0 left-0 right-0 h-8 bg-[#1E2040]" />
            <div className="absolute bottom-3 left-0 right-0 h-1 flex gap-3 px-2">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="flex-1 h-full bg-gold/40 rounded-full" />
              ))}
            </div>
            {/* Truck */}
            <div className="absolute bottom-8 transition-none"
              style={{ left: `${truckPos}%`, transform: 'translateX(-50%)' }}>
              <div className="text-3xl select-none">🚚</div>
            </div>
            {/* Package on truck (disappears as truck moves) */}
            {truckPos < 60 && (
              <div className="absolute bottom-12 transition-none text-sm"
                style={{ left: `${truckPos + 4}%` }}>
                📦
              </div>
            )}
          </div>
          <p className="text-white font-semibold text-sm animate-pulse">Your order is on its way!</p>
        </div>
      )}

      {/* ── Stage 3: Success + Tracking ── */}
      {stage === 3 && (
        <div className="w-full max-w-md space-y-5">

          {/* Success header */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-gold/10 border-2 border-gold flex items-center justify-center mx-auto mb-4
              animate-[scaleIn_0.4s_ease-out_forwards]">
              <svg className="w-8 h-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-white text-2xl font-extrabold mb-1">Order Successful!</h2>
            <p className="text-muted text-sm">
              Confirmation sent to <span className="text-gold">{form?.email}</span>
            </p>
            <p className="text-gold font-bold mt-1">₦{total?.toLocaleString()}</p>
          </div>

          {/* Order ID */}
          <div className="bg-card border border-border rounded-2xl p-4 flex items-center justify-between">
            <div>
              <p className="text-muted text-xs">Order ID</p>
              <p className="text-white font-bold text-sm">#CAC{Date.now().toString().slice(-6)}</p>
            </div>
            <div className="text-right">
              <p className="text-muted text-xs">Est. Delivery</p>
              <p className="text-gold font-semibold text-sm">3 – 5 Business Days</p>
            </div>
          </div>

          {/* Tracking timeline */}
          <div className="bg-card border border-border rounded-2xl p-5">
            <p className="text-white font-semibold mb-4 text-sm">Track Your Order</p>
            <div className="space-y-0">
              {trackingSteps.map((step, i) => (
                <div key={step.label} className="flex items-start gap-3">
                  {/* Line + dot */}
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 border-2 transition-all duration-500 ${
                      step.done
                        ? 'bg-gold border-gold text-bg'
                        : i === 2
                          ? 'bg-[#1a2a6c] border-gold text-gold animate-pulse'
                          : 'bg-card-2 border-border text-muted'
                    }`}>
                      {step.icon}
                    </div>
                    {i < trackingSteps.length - 1 && (
                      <div className={`w-0.5 h-8 mt-1 rounded-full ${step.done ? 'bg-gold' : 'bg-border'}`} />
                    )}
                  </div>
                  <div className="pt-1.5 pb-6">
                    <p className={`text-sm font-semibold ${step.done ? 'text-white' : i === 2 ? 'text-gold' : 'text-muted'}`}>
                      {step.label}
                    </p>
                    {i === 2 && (
                      <p className="text-muted text-xs mt-0.5">
                        In transit{'.'.repeat(dotStep)}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map — styled like the reference: dark with gold route */}
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <div>
                <p className="text-white font-semibold text-sm">Delivery Route</p>
                <p className="text-muted text-xs mt-0.5">{form?.city}, {form?.state}</p>
              </div>
              <div className="flex items-center gap-1.5 bg-gold/10 border border-gold/30 px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                <span className="text-gold text-xs font-bold">LIVE</span>
              </div>
            </div>

            {/* Map visual — dark themed with animated truck route */}
            <div className="relative h-52 bg-[#0d0e1f] overflow-hidden">
              {/* Grid lines simulating map */}
              <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#F5C842" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>

              {/* Road lines */}
              <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                {/* Horizontal roads */}
                <line x1="0" y1="80" x2="100%" y2="80" stroke="#1E2040" strokeWidth="8"/>
                <line x1="0" y1="140" x2="100%" y2="140" stroke="#1E2040" strokeWidth="8"/>
                {/* Vertical roads */}
                <line x1="100" y1="0" x2="100" y2="100%" stroke="#1E2040" strokeWidth="8"/>
                <line x1="250" y1="0" x2="250" y2="100%" stroke="#1E2040" strokeWidth="8"/>
                {/* Gold delivery route */}
                <polyline
                  points="20,80 100,80 100,140 250,140 250,80 350,80"
                  fill="none" stroke="#F5C842" strokeWidth="3"
                  strokeDasharray="8,4"
                  className="animate-[dash_2s_linear_infinite]"
                />
              </svg>

              {/* Origin pin */}
              <div className="absolute" style={{ left: 12, top: 68 }}>
                <div className="w-6 h-6 rounded-full bg-[#1a2a6c] border-2 border-gold flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-gold" />
                </div>
                <p className="text-white text-[9px] font-bold mt-0.5 whitespace-nowrap">Warehouse</p>
              </div>

              {/* Destination pin */}
              <div className="absolute" style={{ right: 16, top: 68 }}>
                <div className="w-6 h-6 rounded-full bg-gold flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-bg" />
                </div>
                <p className="text-gold text-[9px] font-bold mt-0.5 whitespace-nowrap">Your Address</p>
              </div>

              {/* Animated truck on route */}
              <div className="absolute animate-[truckRoute_4s_ease-in-out_infinite]"
                style={{ top: 58, left: 80 }}>
                <div className="text-lg">🚚</div>
              </div>

              {/* Info overlay bottom */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0d0e1f] to-transparent p-3 flex items-center justify-between">
                <div>
                  <p className="text-muted text-[10px]">Distance</p>
                  <p className="text-white text-xs font-bold">~12.4 km</p>
                </div>
                <div>
                  <p className="text-muted text-[10px]">ETA</p>
                  <p className="text-gold text-xs font-bold">3–5 days</p>
                </div>
                <div>
                  <p className="text-muted text-[10px]">Status</p>
                  <p className="text-xs font-bold text-green-400">In Transit</p>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery address card */}
          <div className="bg-card border border-border rounded-2xl p-4 flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#1a2a6c] flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
            </div>
            <div>
              <p className="text-muted text-xs">Delivering to</p>
              <p className="text-white text-sm font-semibold">{form?.name}</p>
              <p className="text-muted text-xs mt-0.5">{form?.address}, {form?.city}, {form?.state}</p>
            </div>
          </div>

          <Link to="/books" className="btn-gold w-full text-center block">Continue Shopping</Link>
        </div>
      )}

      <style>{`
        @keyframes bookFly {
          0%   { transform: translateX(-50%) translateY(0) rotate(0deg); opacity: 1; }
          60%  { transform: translateX(-50%) translateY(60px) rotate(15deg); opacity: 1; }
          100% { transform: translateX(-50%) translateY(110px) rotate(0deg); opacity: 0; }
        }
        @keyframes boxClose {
          0%   { transform: scaleY(0.8); }
          50%  { transform: scaleY(1.1); }
          100% { transform: scaleY(1); }
        }
        @keyframes scaleIn {
          0%   { transform: scale(0); opacity: 0; }
          70%  { transform: scale(1.15); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes truckRoute {
          0%   { left: 80px;  top: 58px; }
          25%  { left: 80px;  top: 128px; }
          50%  { left: 230px; top: 128px; }
          75%  { left: 230px; top: 58px; }
          100% { left: 320px; top: 58px; }
        }
        @keyframes dash {
          to { stroke-dashoffset: -24; }
        }
      `}</style>
    </div>
  )
}
