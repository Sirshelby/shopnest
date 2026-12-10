import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X, SearchX } from 'lucide-react'
import { useProducts } from '../context/ProductsContext'
import { useCatalogGate } from '../components/CatalogStatus'
import ProductCard from '../components/ProductCard'

const sorts = {
  featured: { label: 'Featured', fn: () => 0 },
  rating: { label: 'Top rated', fn: (a, b) => b.rating.stars - a.rating.stars || b.rating.count - a.rating.count },
  'price-asc': { label: 'Price: low to high', fn: (a, b) => a.priceKobo - b.priceKobo },
  'price-desc': { label: 'Price: high to low', fn: (a, b) => b.priceKobo - a.priceKobo },
}
const N = 100 // kobo per naira
const priceRanges = [
  { id: 'u50k', label: 'Under ₦50,000', test: (k) => k < 50_000 * N },
  { id: '50-200k', label: '₦50,000 to ₦200,000', test: (k) => k >= 50_000 * N && k < 200_000 * N },
  { id: '200-500k', label: '₦200,000 to ₦500,000', test: (k) => k >= 200_000 * N && k < 500_000 * N },
  { id: '500k-1m', label: '₦500,000 to ₦1,000,000', test: (k) => k >= 500_000 * N && k < 1_000_000 * N },
  { id: 'o1m', label: '₦1,000,000 & above', test: (k) => k >= 1_000_000 * N },
]

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const q = params.get('q') ?? ''
  const category = params.get('category')
  const sort = params.get('sort') ?? 'featured'
  const price = params.get('price')
  const minRating = Number(params.get('rating') ?? 0)
  const deals = params.get('deals') === '1'
  const { products, categories } = useProducts()
  const gate = useCatalogGate()

  const set = (key, value) => {
    const next = new URLSearchParams(params)
    if (value == null || value === '') next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean)
    return products
      .filter((p) => !category || p.category === category)
      .filter((p) => !deals || p.compareAtPriceKobo)
      .filter((p) => !price || priceRanges.find((r) => r.id === price)?.test(p.priceKobo))
      .filter((p) => p.rating.stars >= minRating)
      .filter((p) => terms.every((t) => `${p.name} ${p.category} ${p.keywords.join(' ')}`.toLowerCase().includes(t)))
      .sort(sorts[sort]?.fn ?? sorts.featured.fn)
  }, [products, q, category, deals, price, minRating, sort])

  const activeChips = [
    q && { key: 'q', label: `"${q}"` },
    category && { key: 'category', label: category },
    deals && { key: 'deals', label: 'Deals' },
    price && { key: 'price', label: priceRanges.find((r) => r.id === price)?.label },
    minRating > 0 && { key: 'rating', label: `${minRating}★ & up` },
  ].filter(Boolean)

  const Filters = (
    <div className="space-y-7 text-sm">
      <div>
        <p className="mb-3 font-semibold text-slate-900">Category</p>
        <ul className="space-y-1">
          <li><button onClick={() => set('category', null)} className={`w-full rounded-lg px-3 py-1.5 text-left ${!category ? 'bg-brand-50 font-semibold text-brand-700' : 'text-slate-600 hover:bg-slate-100'}`}>All categories</button></li>
          {categories.map((c) => (
            <li key={c}><button onClick={() => set('category', c)} className={`w-full rounded-lg px-3 py-1.5 text-left ${category === c ? 'bg-brand-50 font-semibold text-brand-700' : 'text-slate-600 hover:bg-slate-100'}`}>{c} <span className="text-slate-400">({products.filter((p) => p.category === c).length})</span></button></li>
          ))}
        </ul>
      </div>
      <div>
        <p className="mb-3 font-semibold text-slate-900">Price</p>
        <div className="space-y-2">
          {priceRanges.map((r) => (
            <label key={r.id} className="flex cursor-pointer items-center gap-2 text-slate-600">
              <input type="radio" name="price" checked={price === r.id} onChange={() => set('price', r.id)} className="accent-accent-500" /> {r.label}
            </label>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-3 font-semibold text-slate-900">Customer rating</p>
        <div className="space-y-2">
          {[4.5, 4, 3].map((r) => (
            <label key={r} className="flex cursor-pointer items-center gap-2 text-slate-600">
              <input type="radio" name="rating" checked={minRating === r} onChange={() => set('rating', String(r))} className="accent-accent-500" /> {r}★ & up
            </label>
          ))}
        </div>
      </div>
      <label className="flex cursor-pointer items-center gap-2 font-medium text-slate-700">
        <input type="checkbox" checked={deals} onChange={(e) => set('deals', e.target.checked ? '1' : null)} className="size-4 accent-accent-500" /> On sale only
      </label>
    </div>
  )

  if (gate) return gate
  return (
    <div className="container-page py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{q ? `Results for "${q}"` : category ?? (deals ? "Today's deals" : 'All products')}</h1>
          <p className="mt-1 text-sm text-slate-500">{results.length} {results.length === 1 ? 'item' : 'items'}</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setFiltersOpen(true)} className="btn-outline lg:hidden"><SlidersHorizontal className="size-4" /> Filters</button>
          <select value={sort} onChange={(e) => set('sort', e.target.value)} className="input w-auto py-2" aria-label="Sort by">
            {Object.entries(sorts).map(([k, s]) => <option key={k} value={k}>Sort: {s.label}</option>)}
          </select>
        </div>
      </div>

      {activeChips.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-2">
          {activeChips.map((c) => (
            <button key={c.key} onClick={() => set(c.key, null)} className="flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200 hover:ring-slate-300">{c.label} <X className="size-3" /></button>
          ))}
          <button onClick={() => setParams({})} className="text-xs font-semibold text-brand-600 hover:underline">Clear all</button>
        </div>
      )}

      <div className="flex gap-8">
        <aside className="hidden w-56 shrink-0 lg:block"><div className="sticky top-32">{Filters}</div></aside>
        {filtersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/40" onClick={() => setFiltersOpen(false)} />
            <div className="animate-fade-up absolute inset-y-0 left-0 w-80 max-w-[85%] overflow-y-auto bg-white p-6">
              <div className="mb-6 flex items-center justify-between"><p className="text-lg font-bold">Filters</p><button onClick={() => setFiltersOpen(false)} aria-label="Close"><X /></button></div>
              {Filters}
              <button onClick={() => setFiltersOpen(false)} className="btn-dark mt-8 w-full">Show {results.length} results</button>
            </div>
          </div>
        )}
        <div className="flex-1">
          {results.length === 0 ? (
            <div className="card flex flex-col items-center px-6 py-16 text-center">
              <SearchX className="size-12 text-slate-300" />
              <p className="mt-4 text-lg font-semibold text-slate-900">No products match your filters</p>
              <p className="mt-1 text-sm text-slate-500">Try a different search, or ask our AI assistant for help.</p>
              <button onClick={() => setParams({})} className="btn-primary mt-6">Clear filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {results.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
