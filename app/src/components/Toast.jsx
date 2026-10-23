import { createContext, useContext, useState, useCallback, useRef } from 'react'

const ToastContext = createContext(null)

export function useToast() {
  return useContext(ToastContext)
}

function Toast({ id, message, type, duration, onRemove }) {
  const colors = {
    error:   { bar: 'bg-red-500',   icon: 'bg-red-500/20 border-red-500/30',   text: 'text-red-400',   border: 'border-red-500/20' },
    success: { bar: 'bg-green-500', icon: 'bg-green-500/20 border-green-500/30', text: 'text-green-400', border: 'border-green-500/20' },
    info:    { bar: 'bg-gold',      icon: 'bg-gold/20 border-gold/30',          text: 'text-gold',      border: 'border-gold/20' },
  }
  const c = colors[type] || colors.info

  const icons = {
    error: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
    success: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    info: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  }

  return (
    <div className={`relative w-80 bg-[#0d0e1f] border ${c.border} rounded-xl overflow-hidden shadow-2xl`}>
      <div className="flex items-center gap-3 px-4 py-3">
        <div className={`w-7 h-7 rounded-lg border flex items-center justify-center flex-shrink-0 ${c.icon} ${c.text}`}>
          {icons[type] || icons.info}
        </div>
        <p className="text-white text-sm flex-1 leading-snug">{message}</p>
        <button onClick={() => onRemove(id)} className="text-gray-500 hover:text-white transition-colors flex-shrink-0">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      {/* Timeout loading bar */}
      <div className="h-0.5 bg-white/5">
        <div
          className={`h-full ${c.bar} origin-left`}
          style={{ animation: `toast-shrink ${duration}ms linear forwards` }}
        />
      </div>
    </div>
  )
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const counter = useRef(0)

  const remove = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const toast = useCallback((message, type = 'info', duration = 4000) => {
    const id = ++counter.current
    setToasts((prev) => [...prev, { id, message, type, duration }])
    setTimeout(() => remove(id), duration)
  }, [remove])

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="fixed bottom-28 md:bottom-6 right-4 z-[100] flex flex-col gap-2 items-end">
        {toasts.map((t) => (
          <Toast key={t.id} {...t} onRemove={remove} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}
