import { createContext, useCallback, useContext, useState } from 'react'
import { CheckCircle2, AlertCircle, X } from 'lucide-react'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const dismiss = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), [])
  const toast = useCallback((message, type = 'success') => {
    const id = crypto.randomUUID()
    setToasts((t) => [...t.slice(-2), { id, message, type }])
    setTimeout(() => dismiss(id), 3200)
  }, [dismiss])

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 top-20 z-[60] flex flex-col items-center gap-2 px-4" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="animate-fade-up pointer-events-auto flex items-center gap-3 rounded-xl bg-brand-950 px-4 py-3 text-sm text-white shadow-xl">
            {t.type === 'error' ? <AlertCircle className="size-5 text-red-400" /> : <CheckCircle2 className="size-5 text-emerald-400" />}
            <span>{t.message}</span>
            <button onClick={() => dismiss(t.id)} className="ml-2 text-brand-100 hover:text-white" aria-label="Dismiss"><X className="size-4" /></button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)
