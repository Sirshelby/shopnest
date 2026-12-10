import { Loader2, WifiOff } from 'lucide-react'
import { useProducts } from '../context/ProductsContext'

// Shows a loader while products are coming from the API, or an error with a retry button.
// Returns null once the catalog is ready, so pages can do: `const gate = <CatalogStatus />`.
export function useCatalogGate() {
  const { products, status, reload } = useProducts()
  if (products.length) return null
  if (status === 'error')
    return (
      <div className="container-page grid min-h-[50vh] place-items-center py-16 text-center">
        <div>
          <WifiOff className="mx-auto size-10 text-slate-400" />
          <p className="mt-4 text-lg font-semibold text-slate-900">We couldn't load the products</p>
          <p className="mt-1 text-sm text-slate-500">Check your internet connection and try again.</p>
          <button onClick={reload} className="btn-primary mt-6">Try again</button>
        </div>
      </div>
    )
  return (
    <div className="container-page grid min-h-[50vh] place-items-center py-16" role="status">
      <p className="flex items-center gap-3 text-slate-600"><Loader2 className="size-6 animate-spin text-brand-600" /> Loading products…</p>
    </div>
  )
}
