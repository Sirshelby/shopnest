import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Scale, X, ShoppingCart, Check, Minus } from 'lucide-react'
import { useShopper } from '../context/ShopperContext'
import { useProducts } from '../context/ProductsContext'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { useCatalogGate } from '../components/CatalogStatus'
import Rating from '../components/Rating'
import { formatMoney } from '../lib/format'

const rows = [
  ['Price', (p) => <span className="text-base font-bold text-slate-900">{formatMoney(p.priceKobo)}</span>, (ps) => Math.min(...ps.map((p) => p.priceKobo)), (p) => p.priceKobo],
  ['You save', (p) => (p.compareAtPriceKobo ? <span className="font-semibold text-red-600">{formatMoney(p.compareAtPriceKobo - p.priceKobo)}</span> : <Minus className="size-4 text-slate-300" />)],
  ['Rating', (p) => <span className="flex items-center gap-1.5"><Rating stars={p.rating.stars} /> <span className="text-xs text-slate-500">{p.rating.stars}</span></span>, (ps) => Math.max(...ps.map((p) => p.rating.stars)), (p) => p.rating.stars],
  ['Reviews', (p) => p.rating.count],
  ['Brand', (p) => p.brand ?? '—'],
  ['Category', (p) => p.category],
  ['In stock', (p) => (p.stock > 0 ? <span className="flex items-center gap-1 text-emerald-700"><Check className="size-4" /> {p.stock} left</span> : <span className="text-red-600">Sold out</span>)],
  ['Warranty', (p) => p.warranty ?? '1 year warranty'],
  ['Dispatch', (p) => p.shipping ?? '—'],
  ['Weight', (p) => (p.weight ? `${p.weight} g` : '—')],
]

export default function Compare() {
  const { compare, toggleCompare, setCompare } = useShopper()
  const { byId, bySlug } = useProducts()
  const { add } = useCart()
  const toast = useToast()
  const gate = useCatalogGate()
  const [params, setParams] = useSearchParams()

  // Nova links here with ?items=slug1,slug2
  const fromLink = params.get('items')
  useEffect(() => {
    if (!fromLink || !Object.keys(bySlug).length) return
    const ids = fromLink.split(',').map((s) => bySlug[s]?.id).filter(Boolean)
    if (ids.length) setCompare(ids)
    setParams({}, { replace: true })
  }, [fromLink, bySlug, setCompare, setParams])

  if (gate) return gate
  const list = compare.filter((p) => byId[p.id])

  return (
    <div className="container-page py-8">
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Compare products</h1>
      <p className="mt-1 text-sm text-slate-500">Up to 3 products side by side. Best value in each row is highlighted.</p>
      {list.length === 0 ? (
        <div className="card mx-auto mt-8 flex max-w-xl flex-col items-center px-6 py-14 text-center">
          <span className="grid size-20 place-items-center rounded-full bg-brand-50 text-brand-600"><Scale className="size-10" /></span>
          <p className="mt-6 text-xl font-bold text-slate-900">Nothing to compare yet</p>
          <p className="mt-1 text-slate-500">Open a product and tap "Compare", or ask Nova to compare two gadgets for you.</p>
          <Link to="/shop" className="btn-primary mt-8">Browse gadgets</Link>
        </div>
      ) : (
        <div className="card mt-6 overflow-x-auto">
          <table className="w-full min-w-[520px] table-fixed text-sm">
            <colgroup><col className="w-28 sm:w-40" />{list.map((p) => <col key={p.id} />)}</colgroup>
            <thead>
              <tr className="border-b border-slate-200">
                <th />
                {list.map((p) => (
                  <th key={p.id} className="p-3 text-left align-top font-normal sm:p-4">
                    <div className="relative">
                      <button onClick={() => toggleCompare(p.id)} className="absolute -right-1 -top-1 grid size-7 place-items-center rounded-full bg-white text-slate-400 ring-1 ring-slate-200 hover:text-red-500" aria-label={`Remove ${p.name}`}><X className="size-4" /></button>
                      <Link to={`/product/${p.slug}`} className="mx-auto grid aspect-square max-w-44 place-items-center rounded-xl bg-slate-50 p-3"><img src={p.image} alt="" className="max-h-full object-contain" /></Link>
                      <Link to={`/product/${p.slug}`} className="mt-3 line-clamp-2 font-semibold text-slate-900 hover:text-brand-600">{p.name}</Link>
                      <button onClick={() => { add(p.id); toast(`Added "${p.name}" to cart`) }} disabled={p.stock <= 0} className="btn-primary mt-3 w-full px-3 py-2 text-xs sm:text-sm"><ShoppingCart className="size-4" /> Add to cart</button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, render, best, score]) => {
                const top = best && list.length > 1 ? best(list) : null
                return (
                  <tr key={label} className="border-b border-slate-100 last:border-0">
                    <th className="bg-slate-50 p-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 sm:p-4">{label}</th>
                    {list.map((p) => <td key={p.id} className={`p-3 align-top text-slate-700 sm:p-4 ${top != null && score(p) === top ? 'bg-emerald-50' : ''}`}>{render(p)}</td>)}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
