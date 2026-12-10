import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { categories, fetchCatalog } from '../lib/dummyjson'

const ProductsContext = createContext(null)
const CACHE_KEY = 'shopnest.catalog.v1'
const CACHE_MS = 60 * 60 * 1000 // reuse the API response for an hour

function readCache() {
  try {
    const c = JSON.parse(sessionStorage.getItem(CACHE_KEY))
    return c && Date.now() - c.at < CACHE_MS ? c.products : null
  } catch {
    return null
  }
}

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState(() => readCache() ?? [])
  const [status, setStatus] = useState(() => (products.length ? 'ready' : 'loading'))

  const load = useCallback(async () => {
    setStatus('loading')
    try {
      const list = await fetchCatalog()
      setProducts(list)
      setStatus('ready')
      try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), products: list })) } catch { /* storage full */ }
    } catch (e) {
      console.warn('Could not load products from DummyJSON', e)
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    if (!readCache()) load()
  }, [load])

  const value = useMemo(() => {
    const byId = Object.fromEntries(products.map((p) => [p.id, p]))
    const bySlug = Object.fromEntries(products.map((p) => [p.slug, p]))
    return { products, categories, byId, bySlug, status, loading: status === 'loading', error: status === 'error', reload: load }
  }, [products, status, load])

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>
}

export const useProducts = () => useContext(ProductsContext)
