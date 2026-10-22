import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

// Stage 0: packing  Stage 1: sealing  Stage 2: truck  Stage 3: done
export default function OrderSuccess({ form, total }) {
  const [stage, setStage] = useState(0)
  const [dotStep, setDotStep] = useState(0)

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 1400)
    const t2 = setTimeout(() => setStage(2), 2600)
    const t3 = setTimeout(() => setStage(3), 5000)
    return () => [t1, t2, t3].forEach(clearTimeout)
  }, [])

  useEffect(() => {
    if (stage !== 3) return
    const iv = setInterval(() => setDotStep((p) => (p + 1) % 4), 600)
    return () => clearInterval(iv)
  }, [stage])

  const trackingSteps = [
    { label: 'Order Confirmed', sub: 'Payment received',        done: true  },
    { label: 'Being Packaged',  sub: 'Preparing your items',    done: true  },
    { label: 'Out for Delivery', sub: `In transit${'.'.repeat(dotStep)}`, active: true },
    { label: 'Delivered',       sub: 'Estimated 3–5 business days', done: false },
  ]

  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center px-4 pt-16 pb-10">

      {/* ── Stage 0: Packing ── */}
      {stage === 0 && (
        <div className="flex flex-col items-center gap-8">
          <div className="relative w-40 h-40">
            {/* Open box */}
            <svg viewBox="0 0 120 100" className="w-full h-full" fill="none">
              {/* Box body */}
              <rect x="20" y="50" width="80" height="50" rx="4" fill="#F5C842" />
              <rect x="20" y="50" width="80" height="50" rx="4" stroke="#d4a800" strokeWidth="1.5" />
              {/* CAC label */}
              <text x="60" y="82" textAnchor="middle" fill="#0B0C1A" fontSize="10" fontWeight="bold">C.A.C</text>
              {/* Left flap open */}
              <path d="M20 50 L20 28 L60 28 L60 50" fill="#F5C842" stroke="#d4a800" strokeWidth="1.5"
                style={{ transformOrigin: '20px 50px', transform: 'rotateX(-50deg)' }} />
              {/* Right flap open */}
              <path d="M60 50 L60 28 L100 28 L100 50" fill="#e8b800" stroke="#d4a800" strokeWidth="1.5"
                style={{ transformOrigin: '100px 50px', transform: 'rotateX(-50deg)' }} />
            </svg>
            {/* Book flying in */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 animate-[bookDrop_1.2s_ease-in_forwards]">
              <svg viewBox="0 0 36 48" width="36" height="48">
                <rect width="36" height="48" rx="3" fill="#1a2a6c" />
                <rect x="4" y="4" width="28" height="40" rx="2" fill="#13142A" />
                <line x1="8" y1="14" x2="28" y2="14" stroke="#F5C842" strokeWidth="1.5" />
                <line x1="8" y1="20" x2="28" y2="20" stroke="#F5C842" strokeWidth="1" opacity="0.5" />
                <line x1="8" y1="26" x2="22" y2="26" stroke="#F5C842" strokeWidth="1" opacity="0.5" />
              </svg>
            </div>
          </div>
          <p className="text-white font-semibold text-sm tracking-wide animate-pulse">Packing your order...</p>
        </div>
      )}

      {/* ── Stage 1: Sealing ── */}
      {stage === 1 && (
        <div className="flex flex-col items-center gap-8">
          <div className="animate-[popIn_0.5s_cubic-bezier(0.34,1.56,0.64,1)_forwards]">
            <svg viewBox="0 0 120 100" width="160" height="133" fill="none">
              {/* Sealed box */}
              <rect x="20" y="30" width="80" height="70" rx="4" fill="#F5C842" />
              <rect x="20" y="30" width="80" height="70" rx="4" stroke="#d4a800" strokeWidth="1.5" />
              {/* Tape strip */}
              <rect x="20" y="60" width="80" height="8" fill="#d4a800" opacity="0.6" />
              <text x="60" y="72" textAnchor="middle" fill="#0B0C1A" fontSize="9" fontWeight="bold">C.A.C</text>
              {/* Closed flaps */}
              <path d="M20 30 L60 42 L100 30" fill="#e8b800" stroke="#d4a800" strokeWidth="1.5" />
            </svg>
          </div>
          <p className="text-white font-semibold text-sm tracking-wide animate-pulse">Sealing the box...</p>
        </div>
      )}

      {/* ── Stage 2: Truck driving ── */}
      {stage === 2 && (
        <div className="flex flex-col items-center gap-6 w-full max-w-sm">
          <div className="relative w-full h-36 bg-[#0d0e1f] rounded-2xl border border-border overflow-hidden">
            {/* Sky gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0d0e1f] to-[#13142A]" />

            {/* Road surface */}
            <div className="absolute bottom-0 left-0 right-0 h-10 bg-[#1a1b2e]" />
            {/* Road edge line */}
            <div className="absolute bottom-10 left-0 right-0 h-px bg-[#2a2b40]" />
            {/* Dashed center line */}
            <div className="absolute bottom-4 left-0 right-0 h-1 flex gap-2 px-0 overflow-hidden">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="w-8 flex-shrink-0 h-full bg-gold/30 rounded-full" />
              ))}
            </div>

            {/* Truck SVG — animates across */}
            <div className="absolute bottom-10 animate-[driveAcross_2.2s_ease-in-out_forwards]">
              <svg viewBox="0 0 90 44" width="90" height="44" fill="none">
                {/* Trailer */}
                <rect x="0" y="8" width="58" height="28" rx="3" fill="#1a2a6c" />
                <rect x="0" y="8" width="58" height="28" rx="3" stroke="#2a3a7c" strokeWidth="1" />
                {/* CAC label on trailer */}
                <text x="29" y="26" textAnchor="middle" fill="#F5C842" fontSize="8" fontWeight="bold">C.A.C</text>
                {/* Cab */}
                <rect x="58" y="14" width="28" height="22" rx="3" fill="#243080" />
                <rect x="58" y="14" width="28" height="22" rx="3" stroke="#2a3a7c" strokeWidth="1" />
                {/* Windshield */}
                <rect x="62" y="17" width="16" height="10" rx="2" fill="#0d1640" opacity="0.9" />
                {/* Headlight */}
                <rect x="83" y="22" width="4" height="3" rx="1" fill="#F5C842" opacity="0.9" />
                {/* Exhaust pipe */}
                <rect x="60" y="10" width="3" height="6" rx="1" fill="#2a3a7c" />
                {/* Wheels */}
                <circle cx="14" cy="36" r="6" fill="#0d0e1f" stroke="#F5C842" strokeWidth="1.5" />
                <circle cx="14" cy="36" r="2.5" fill="#F5C842" />
                <circle cx="44" cy="36" r="6" fill="#0d0e1f" stroke="#F5C842" strokeWidth="1.5" />
                <circle cx="44" cy="36" r="2.5" fill="#F5C842" />
                <circle cx="74" cy="36" r="6" fill="#0d0e1f" stroke="#F5C842" strokeWidth="1.5" />
                <circle cx="74" cy="36" r="2.5" fill="#F5C842" />
              </svg>
            </div>

            {/* Speed lines */}
            <div className="absolute bottom-14 left-0 right-0 animate-[speedLines_0.4s_linear_infinite] flex flex-col gap-1 opacity-20">
              <div className="h-px bg-white w-16 ml-4" />
              <div className="h-px bg-white w-10 ml-8" />
            </div>
          </div>
          <p className="text-white font-semibold text-sm tracking-wide animate-pulse">Your order is on its way!</p>
        </div>
      )}

      {/* ── Stage 3: Success + Tracking ── */}
      {stage === 3 && (
        <div className="w-full max-w-md space-y-4">

          {/* Success checkmark */}
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-gold/10 border-2 border-gold flex items-center justify-center mx-auto mb-4
              animate-[popIn_0.4s_cubic-bezier(0.34,1.56,0.64,1)_forwards]">
              <svg className="w-8 h-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-white text-2xl font-extrabold mb-1">Order Placed!</h2>
            <p className="text-muted text-sm">
              Confirmation sent to <span className="text-gold">{form?.email}</span>
            </p>
            <p className="text-gold font-bold mt-1">₦{total?.toLocaleString()}</p>
          </div>

          {/* Order ID + ETA */}
          <div className="bg-card border border-border rounded-2xl p-4 flex items-center justify-between">
            <div>
              <p className="text-muted text-xs">Order ID</p>
              <p className="text-white font-bold text-sm">#CAC{Date.now().toString().slice(-6)}</p>
            </div>
            <div className="text-right">
              <p className="text-muted text-xs">Est. Delivery</p>
              <p className="text-gold font-semibold text-sm">3–5 Business Days</p>
            </div>
          </div>

          {/* Tracking timeline */}
          <div className="bg-card border border-border rounded-2xl p-5">
            <p className="text-white font-semibold mb-5 text-sm">Order Tracking</p>
            <div className="space-y-0">
              {trackingSteps.map((step, i) => (
                <div key={step.label} className="flex items-start gap-3">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border-2 transition-all duration-500 ${
                      step.done
                        ? 'bg-gold border-gold'
                        : step.active
                          ? 'bg-[#1a2a6c] border-gold animate-pulse'
                          : 'bg-transparent border-border'
                    }`}>
                      {step.done ? (
                        <svg className="w-4 h-4 text-bg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : step.active ? (
                        <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-border" />
                      )}
                    </div>
                    {i < trackingSteps.length - 1 && (
                      <div className={`w-0.5 h-8 mt-1 rounded-full transition-colors duration-500 ${step.done ? 'bg-gold' : 'bg-border'}`} />
                    )}
                  </div>
                  <div className="pt-1 pb-6">
                    <p className={`text-sm font-semibold ${step.done ? 'text-white' : step.active ? 'text-gold' : 'text-muted'}`}>
                      {step.label}
                    </p>
                    <p className="text-muted text-xs mt-0.5">{step.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Delivery route map */}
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

            <div className="relative h-52 bg-[#0d0e1f] overflow-hidden">
              {/* Grid */}
              <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="mapgrid" width="28" height="28" patternUnits="userSpaceOnUse">
                    <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#F5C842" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#mapgrid)" />
              </svg>

              {/* Roads + animated route */}
              <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <line x1="0" y1="85" x2="100%" y2="85" stroke="#1E2040" strokeWidth="10" />
                <line x1="0" y1="145" x2="100%" y2="145" stroke="#1E2040" strokeWidth="10" />
                <line x1="95" y1="0" x2="95" y2="100%" stroke="#1E2040" strokeWidth="10" />
                <line x1="245" y1="0" x2="245" y2="100%" stroke="#1E2040" strokeWidth="10" />
                {/* Gold animated route */}
                <polyline
                  points="18,85 95,85 95,145 245,145 245,85 340,85"
                  fill="none" stroke="#F5C842" strokeWidth="2.5"
                  strokeDasharray="10,5"
                  style={{ animation: 'dash 1.8s linear infinite' }}
                />
              </svg>

              {/* Warehouse pin */}
              <div className="absolute" style={{ left: 8, top: 68 }}>
                <div className="w-7 h-7 rounded-full bg-[#1a2a6c] border-2 border-gold flex items-center justify-center">
                  <svg className="w-3 h-3 text-gold" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <p className="text-white text-[8px] font-bold mt-0.5 whitespace-nowrap">Warehouse</p>
              </div>

              {/* Destination pin */}
              <div className="absolute" style={{ right: 10, top: 68 }}>
                <div className="w-7 h-7 rounded-full bg-gold flex items-center justify-center">
                  <svg className="w-3 h-3 text-bg" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <p className="text-gold text-[8px] font-bold mt-0.5 whitespace-nowrap">Your Address</p>
              </div>

              {/* Animated truck on route */}
              <div className="absolute" style={{ top: 62, left: 70, animation: 'mapTruck 4s ease-in-out infinite' }}>
                <svg viewBox="0 0 44 22" width="44" height="22" fill="none">
                  <rect x="0" y="2" width="28" height="14" rx="2" fill="#1a2a6c" />
                  <rect x="28" y="6" width="14" height="10" rx="2" fill="#243080" />
                  <rect x="30" y="8" width="8" height="5" rx="1" fill="#0d1640" opacity="0.9" />
                  <rect x="40" y="10" width="3" height="2" rx="0.5" fill="#F5C842" />
                  <circle cx="7" cy="18" r="3" fill="#0d0e1f" stroke="#F5C842" strokeWidth="1" />
                  <circle cx="7" cy="18" r="1.2" fill="#F5C842" />
                  <circle cx="21" cy="18" r="3" fill="#0d0e1f" stroke="#F5C842" strokeWidth="1" />
                  <circle cx="21" cy="18" r="1.2" fill="#F5C842" />
                  <circle cx="36" cy="18" r="3" fill="#0d0e1f" stroke="#F5C842" strokeWidth="1" />
                  <circle cx="36" cy="18" r="1.2" fill="#F5C842" />
                </svg>
              </div>

              {/* Bottom info bar */}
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

          {/* Delivery address */}
          <div className="bg-card border border-border rounded-2xl p-4 flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#1a2a6c] flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <p className="text-muted text-xs">Delivering to</p>
              <p className="text-white text-sm font-semibold">{form?.name}</p>
              <p className="text-muted text-xs mt-0.5">{form?.address}, {form?.city}, {form?.state}</p>
            </div>
          </div>

          <div className="flex gap-3">
            <Link to="/my-orders" className="btn-ghost flex-1 text-center text-sm font-semibold">View My Orders</Link>
            <Link to="/books" className="btn-gold flex-1 text-center">Continue Shopping</Link>
          </div>
        </div>
      )}

      <style>{`
        @keyframes bookDrop {
          0%   { transform: translateX(-50%) translateY(-10px) rotate(-8deg); opacity: 1; }
          70%  { transform: translateX(-50%) translateY(55px) rotate(5deg);  opacity: 1; }
          100% { transform: translateX(-50%) translateY(80px) rotate(0deg);  opacity: 0; }
        }
        @keyframes popIn {
          0%   { transform: scale(0.5); opacity: 0; }
          70%  { transform: scale(1.08); }
          100% { transform: scale(1);   opacity: 1; }
        }
        @keyframes driveAcross {
          0%   { left: -100px; }
          100% { left: 110%; }
        }
        @keyframes speedLines {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-40px); }
        }
        @keyframes mapTruck {
          0%   { left: 70px;  top: 62px; }
          25%  { left: 70px;  top: 122px; }
          50%  { left: 220px; top: 122px; }
          75%  { left: 220px; top: 62px; }
          100% { left: 310px; top: 62px; }
        }
        @keyframes dash {
          to { stroke-dashoffset: -30; }
        }
      `}</style>
    </div>
  )
}
