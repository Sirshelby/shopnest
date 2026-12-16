import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { categories, fetchCatalog, USD_TO_NGN } from '../lib/dummyjson'
import { getAllReviews, getCustomProducts, getOverrides, STORE_EVENT } from '../lib/store'

const ProductsContext = createContext(null)
const CACHE_KEY = 'shopnest.catalog.v2'
const CACHE_MS = 60 * 60 * 1000 // reuse the API response for an hour

function readCache() {
  try {
    const c = JSON.parse(sessionStorage.getItem(CACHE_KEY))
    return c && Date.now() - c.at < CACHE_MS ? c : null
  } catch {
    return null
  }
}

// Today's dollar to naira rate from our server. Falls back to the fixed rate.
async function loadRate() {
  try {
    const res = await fetch('/api/rate', { signal: AbortSignal.timeout(4000) })
    if (!res.ok) throw new Error()
    const d = await res.json()
    if (Number.isFinite(d.rate) && d.rate > 0) return d
  } catch { /* offline or no server */ }
  return { rate: USD_TO_NGN, live: false, updatedAt: null }
}

const round = (n) => Math.round(n * 2) / 2

// Apply store-admin edits and shopper reviews on top of the API data.
function applyLocal(base) {
  const overrides = getOverrides()
  const reviews = getAllReviews()
  const custom = getCustomProducts()
  return [...custom, ...base].map((p) => {
    const o = overrides[p.id] ?? {}
    const local = reviews[p.id] ?? []
    let next = { ...p, ...o }
    if (o.priceKobo != null && p.compareAtPriceKobo && o.compareAtPriceKobo === undefined)
      next.compareAtPriceKobo = p.compareAtPriceKobo > o.priceKobo ? p.compareAtPriceKobo : null
    if (local.length) {
      const apiCount = p.reviews?.length ?? 0
      const base = p.ratingValue ?? p.rating.stars
      const avg = (base * apiCount + local.reduce((s, r) => s + r.rating, 0)) / (apiCount + local.length)
      next = { ...next, reviews: [...local, ...(p.reviews ?? [])], rating: { stars: round(avg), count: apiCount + local.length } }
    }
    return next
  })
}

export function ProductsProvider({ children }) {
  const cache = readCache()
  const [base, setBase] = useState(() => cache?.products ?? [])
  const [rate, setRate] = useState(() => cache?.rate ?? { rate: USD_TO_NGN, live: false })
  const [status, setStatus] = useState(() => (base.length ? 'ready' : 'loading'))
  const [localVersion, setLocalVersion] = useState(0)

  const load = useCallback(async () => {
    setStatus('loading')
    try {
      const r = await loadRate()
      const list = await fetchCatalog(fetch, r.rate)
      setBase(list)
      setRate(r)
      setStatus('ready')
      try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), products: list, rate: r })) } catch { /* storage full */ }
    } catch (e) {
      console.warn('Could not load products from DummyJSON', e)
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    if (!readCache()) load()
  }, [load])

  // Re-apply local edits when the admin or a shopper changes something (also from other tabs).
  useEffect(() => {
    const bump = () => setLocalVersion((v) => v + 1)
    window.addEventListener(STORE_EVENT, bump)
    window.addEventListener('storage', bump)
    return () => { window.removeEventListener(STORE_EVENT, bump); window.removeEventListener('storage', bump) }
  }, [])

  const value = useMemo(() => {
    const all = applyLocal(base)
    const products = all.filter((p) => !p.hidden)
    const byId = Object.fromEntries(all.map((p) => [p.id, p]))
    const bySlug = Object.fromEntries(products.map((p) => [p.slug, p]))
    return { products, allProducts: all, categories, byId, bySlug, rate, status, loading: status === 'loading', error: status === 'error', reload: load }
    // localVersion re-runs applyLocal after local edits
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [base, rate, status, load, localVersion])

  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>
}

export const useProducts = () => useContext(ProductsContext)
