import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { LayoutDashboard, Package, Boxes, Plus, Search, Eye, EyeOff, RotateCcw, Trash2, TrendingUp, AlertTriangle, ShoppingBag, Users } from 'lucide-react'
import { useProducts } from '../context/ProductsContext'
import { useToast } from '../context/ToastContext'
import { useCatalogGate } from '../components/CatalogStatus'
import { slugify } from '../lib/dummyjson'
import { formatDate, formatMoney, orderStatus, ORDER_STATUSES } from '../lib/format'
import * as store from '../lib/store'

const tabs = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'products', label: 'Products', icon: Boxes },
  { id: 'add', label: 'Add product', icon: Plus },
]

// Re-read orders whenever local data changes.
function useAllOrders() {
  const [orders, setOrders] = useState(store.getAllOrders)
  useEffect(() => {
    const refresh = () => setOrders(store.getAllOrders())
    window.addEventListener(store.STORE_EVENT, refresh)
    window.addEventListener('storage', refresh)
    return () => { window.removeEventListener(store.STORE_EVENT, refresh); window.removeEventListener('storage', refresh) }
  }, [])
  return orders
}

function Stat({ icon: Icon, label, value, note, tone = 'bg-brand-50 text-brand-700' }) {
  return (
    <div className="card flex items-center gap-4 p-5">
      <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${tone}`}><Icon className="size-6" /></span>
      <div className="min-w-0"><p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p><p className="truncate text-xl font-bold text-slate-900">{value}</p>{note && <p className="text-xs text-slate-500">{note}</p>}</div>
    </div>
  )
}

function Overview({ orders, products, rate, go }) {
  const live = orders.filter((o) => o.status !== 'Cancelled')
  const revenue = live.reduce((s, o) => s + o.totals.total, 0)
  const open = live.filter((o) => orderStatus(o).label !== 'Delivered').length
  const low = products.filter((p) => p.stock <= 5 && !p.hidden).sort((a, b) => a.stock - b.stock)
  const customers = new Set(orders.map((o) => o.userId)).size
  const sold = {}
  for (const o of live) for (const i of o.items) sold[i.name] = (sold[i.name] ?? 0) + i.quantity
  const top = Object.entries(sold).sort((a, b) => b[1] - a[1]).slice(0, 5)
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat icon={TrendingUp} label="Revenue" value={formatMoney(revenue)} note={`${live.length} orders`} tone="bg-emerald-50 text-emerald-700" />
        <Stat icon={ShoppingBag} label="Open orders" value={open} note="Not yet delivered" tone="bg-amber-50 text-amber-700" />
        <Stat icon={Users} label="Customers" value={customers} note="With at least one order" />
        <Stat icon={AlertTriangle} label="Low stock" value={low.length} note="5 or fewer left" tone="bg-red-50 text-red-600" />
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-5">
          <div className="mb-3 flex items-center justify-between"><h2 className="font-bold text-slate-900">Low stock</h2><button onClick={() => go('products')} className="text-sm font-semibold text-brand-600 hover:underline">Manage stock</button></div>
          {low.length ? <ul className="divide-y divide-slate-100">{low.slice(0, 6).map((p) => <li key={p.id} className="flex items-center justify-between gap-3 py-2 text-sm"><span className="truncate">{p.name}</span><span className={`shrink-0 font-semibold ${p.stock === 0 ? 'text-red-600' : 'text-amber-600'}`}>{p.stock === 0 ? 'Sold out' : `${p.stock} left`}</span></li>)}</ul> : <p className="text-sm text-slate-500">Everything is well stocked.</p>}
        </section>
        <section className="card p-5">
          <h2 className="mb-3 font-bold text-slate-900">Best sellers</h2>
          {top.length ? <ul className="divide-y divide-slate-100">{top.map(([name, qty]) => <li key={name} className="flex items-center justify-between gap-3 py-2 text-sm"><span className="truncate">{name}</span><span className="shrink-0 font-semibold">{qty} sold</span></li>)}</ul> : <p className="text-sm text-slate-500">No sales yet.</p>}
        </section>
      </div>
      <p className="text-xs text-slate-500">Prices use today's rate of ₦{rate.rate.toLocaleString('en-NG')} to $1{rate.live ? ' (live)' : ' (fixed fallback)'}. Orders and edits are saved in this browser until the store has a shared database.</p>
    </div>
  )
}

function Orders({ orders }) {
  const toast = useToast()
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('All')
  const shown = orders.filter((o) => (filter === 'All' || orderStatus(o).label === filter) && (!q || `${o.id} ${o.customer.name} ${o.customer.email} ${o.shippingAddress.state}`.toLowerCase().includes(q.toLowerCase())))
  const change = (o, status) => { store.setOrderStatus(o.userId, o.id, status); toast(`${o.id} marked ${status}`) }
  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1"><Search className="absolute left-3 top-3 size-4 text-slate-400" /><input className="input pl-9" placeholder="Search by order, customer or state" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <select className="input sm:w-48" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by status"><option>All</option>{ORDER_STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
      </div>
      {shown.length === 0 ? <p className="card p-10 text-center text-slate-500">{orders.length ? 'No orders match.' : 'No orders yet.'}</p> : (
        <div className="space-y-3">
          {shown.map((o) => {
            const st = orderStatus(o)
            return (
              <article key={`${o.userId}-${o.id}`} className="card p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-900">{o.id} <span className={`ml-1 rounded-full px-2 py-0.5 text-xs font-semibold ${st.tone}`}>{st.label}</span></p>
                    <p className="mt-1 text-sm text-slate-600">{o.customer.name} · {o.shippingAddress.phone} · {o.shippingAddress.city}, {o.shippingAddress.state}</p>
                    <p className="text-xs text-slate-500">Placed {formatDate(o.placedAt, { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })} · {o.payment.label} · {o.delivery.label}</p>
                  </div>
                  <div className="text-right"><p className="text-lg font-bold text-slate-900">{formatMoney(o.totals.total)}</p><p className="text-xs text-slate-500">{(n => `${n} ${n === 1 ? "item" : "items"}`)(o.items.reduce((s, i) => s + i.quantity, 0))}</p></div>
                </div>
                <p className="mt-3 line-clamp-2 text-sm text-slate-600">{o.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                  <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-slate-500">Set status</span>
                  {ORDER_STATUSES.map((s) => (
                    <button key={s} onClick={() => change(o, s)} disabled={st.label === s} className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 transition ${st.label === s ? 'bg-brand-900 text-white ring-brand-900' : s === 'Cancelled' ? 'text-red-600 ring-red-200 hover:bg-red-50' : 'text-slate-700 ring-slate-300 hover:bg-slate-50'}`}>{s}</button>
                  ))}
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}

function ProductRow({ p, override }) {
  const toast = useToast()
  const [price, setPrice] = useState(String(Math.round(p.priceKobo / 100)))
  const [stock, setStock] = useState(String(p.stock))
  useEffect(() => { setPrice(String(Math.round(p.priceKobo / 100))); setStock(String(p.stock)) }, [p.priceKobo, p.stock])
  const custom = p.id.startsWith('cp-')
  const dirty = price !== String(Math.round(p.priceKobo / 100)) || stock !== String(p.stock)
  const save = () => {
    const n = Math.round(Number(price.replace(/[,\s₦]/g, '')))
    const s = Math.round(Number(stock))
    if (!(n >= 100) || !(s >= 0)) return toast('Enter a price of at least ₦100 and a stock of 0 or more', 'error')
    if (custom) store.saveCustomProduct({ ...store.getCustomProducts().find((c) => c.id === p.id), priceKobo: n * 100, stock: s })
    else store.setOverride(p.id, { priceKobo: n * 100, stock: s })
    toast(`Saved ${p.name}`)
  }
  const toggleHidden = () => {
    if (custom) store.saveCustomProduct({ ...store.getCustomProducts().find((c) => c.id === p.id), hidden: !p.hidden })
    else store.setOverride(p.id, { hidden: !p.hidden })
    toast(p.hidden ? `${p.name} is back in the shop` : `${p.name} is hidden from the shop`)
  }
  return (
    <li className={`grid grid-cols-[3rem_1fr] items-center gap-x-3 gap-y-2 py-3 sm:grid-cols-[3rem_1fr_8rem_5.5rem_auto] ${p.hidden ? 'opacity-60' : ''}`}>
      <img src={p.image} alt="" className="size-12 rounded-lg bg-slate-50 object-contain p-1" />
      <div className="min-w-0">
        <Link to={`/product/${p.slug}`} className="line-clamp-1 text-sm font-medium text-slate-900 hover:text-brand-600">{p.name}</Link>
        <p className="text-xs text-slate-500">{p.category}{custom && ' · added by staff'}{override && !custom && ' · edited'}{p.hidden && ' · hidden'}</p>
      </div>
      <label className="col-span-2 flex items-center gap-2 text-xs text-slate-500 sm:col-span-1"><span className="w-10 sm:hidden">Price</span><span className="relative flex-1"><span className="absolute left-2.5 top-2 text-sm text-slate-400">₦</span><input value={price} onChange={(e) => setPrice(e.target.value)} inputMode="numeric" className="input py-1.5 pl-6 pr-2" aria-label={`Price of ${p.name}`} /></span></label>
      <label className="col-span-2 flex items-center gap-2 text-xs text-slate-500 sm:col-span-1"><span className="w-10 sm:hidden">Stock</span><input value={stock} onChange={(e) => setStock(e.target.value)} inputMode="numeric" className="input py-1.5" aria-label={`Stock of ${p.name}`} /></label>
      <div className="col-span-2 flex gap-1 sm:col-span-1">
        <button onClick={save} disabled={!dirty} className="btn-primary px-3 py-1.5 text-xs">Save</button>
        <button onClick={toggleHidden} className="grid size-8 place-items-center rounded-full text-slate-500 hover:bg-slate-100" title={p.hidden ? 'Show in shop' : 'Hide from shop'} aria-label={p.hidden ? 'Show in shop' : 'Hide from shop'}>{p.hidden ? <Eye className="size-4" /> : <EyeOff className="size-4" />}</button>
        {override && !custom && <button onClick={() => { store.clearOverride(p.id); toast('Reset to API price and stock') }} className="grid size-8 place-items-center rounded-full text-slate-500 hover:bg-slate-100" title="Reset to API values" aria-label="Reset to API values"><RotateCcw className="size-4" /></button>}
        {custom && <button onClick={() => { store.deleteCustomProduct(p.id); toast(`Deleted ${p.name}`) }} className="grid size-8 place-items-center rounded-full text-red-500 hover:bg-red-50" title="Delete product" aria-label="Delete product"><Trash2 className="size-4" /></button>}
      </div>
    </li>
  )
}

function Products({ products, categories }) {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const overrides = store.getOverrides()
  const shown = products.filter((p) => (cat === 'All' || p.category === cat) && (!q || p.name.toLowerCase().includes(q.toLowerCase())))
  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1"><Search className="absolute left-3 top-3 size-4 text-slate-400" /><input className="input pl-9" placeholder="Search products" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <select className="input sm:w-48" value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category"><option>All</option>{categories.map((c) => <option key={c}>{c}</option>)}</select>
      </div>
      <div className="card px-4 sm:px-5">
        <div className="hidden grid-cols-[3rem_1fr_8rem_5.5rem_auto] gap-3 border-b border-slate-100 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:grid"><span /><span>Product</span><span>Price</span><span>Stock</span><span className="w-[6.5rem]" /></div>
        <ul className="divide-y divide-slate-100">{shown.map((p) => <ProductRow key={p.id} p={p} override={!!overrides[p.id]} />)}</ul>
        {!shown.length && <p className="py-8 text-center text-sm text-slate-500">No products match.</p>}
      </div>
    </div>
  )
}

function AddProduct({ categories, go }) {
  const toast = useToast()
  const empty = { name: '', brand: '', category: categories[0], price: '', oldPrice: '', stock: '10', image: '', description: '' }
  const [f, setF] = useState(empty)
  const [error, setError] = useState('')
  const field = (k) => ({ value: f[k], onChange: (e) => setF((x) => ({ ...x, [k]: e.target.value })) })
  const submit = (e) => {
    e.preventDefault()
    const price = Math.round(Number(f.price.replace(/[,\s₦]/g, '')))
    const old = Math.round(Number(f.oldPrice.replace(/[,\s₦]/g, ''))) || 0
    const stock = Math.round(Number(f.stock))
    if (f.name.trim().length < 3) return setError('Enter a product name.')
    if (!(price >= 100)) return setError('Enter a price of at least ₦100.')
    if (!(stock >= 0)) return setError('Enter the number in stock.')
    if (f.image && !/^https:\/\/\S+$/.test(f.image.trim())) return setError('Image must be an https:// link.')
    const id = `cp-${crypto.randomUUID().slice(0, 8)}`
    store.saveCustomProduct({
      id, slug: `${slugify(f.name)}-${id}`, name: f.name.trim(), brand: f.brand.trim() || null, category: f.category,
      image: f.image.trim() || '/images/placeholder.svg', images: [f.image.trim() || '/images/placeholder.svg'],
      priceKobo: price * 100, compareAtPriceKobo: old > price ? old * 100 : null, stock,
      description: f.description.trim() || `${f.name.trim()}, sold by TheShopNest with a 1-year warranty.`,
      features: [f.brand.trim() && `Brand: ${f.brand.trim()}`, '1 year warranty', 'Ships in 1-2 business days', '7 days return policy'].filter(Boolean),
      keywords: [f.brand, f.category, ...f.name.split(/\s+/)].filter(Boolean).map((k) => k.toLowerCase()),
      rating: { stars: 0, count: 0 }, ratingValue: 0, reviews: [], warranty: '1 year warranty', shipping: 'Ships in 1-2 business days',
      availability: stock > 0 ? 'In Stock' : 'Out of Stock', isNew: true, bestseller: false, createdAt: new Date().toISOString(),
    })
    toast(`${f.name.trim()} is now in the shop`)
    setF(empty)
    go('products')
  }
  return (
    <form onSubmit={submit} className="card grid max-w-3xl gap-4 p-5 sm:grid-cols-2 sm:p-6">
      <div className="sm:col-span-2"><label className="label">Product name</label><input className="input" placeholder="e.g. Tecno Camon 30 Pro 256GB" {...field('name')} /></div>
      <div><label className="label">Brand</label><input className="input" placeholder="e.g. Tecno" {...field('brand')} /></div>
      <div><label className="label">Category</label><select className="input" {...field('category')}>{categories.map((c) => <option key={c}>{c}</option>)}</select></div>
      <div><label className="label">Price (₦)</label><input className="input" inputMode="numeric" placeholder="385000" {...field('price')} /></div>
      <div><label className="label">Old price (₦) <span className="font-normal text-slate-400">(optional, shows a discount)</span></label><input className="input" inputMode="numeric" {...field('oldPrice')} /></div>
      <div><label className="label">Stock</label><input className="input" inputMode="numeric" {...field('stock')} /></div>
      <div><label className="label">Image link <span className="font-normal text-slate-400">(https://)</span></label><input className="input" placeholder="https://…" {...field('image')} /></div>
      <div className="sm:col-span-2"><label className="label">Description</label><textarea rows={3} className="input resize-none" {...field('description')} /></div>
      {error && <p className="text-sm text-red-600 sm:col-span-2">{error}</p>}
      <div className="sm:col-span-2"><button className="btn-primary"><Plus className="size-4" /> Add to shop</button></div>
    </form>
  )
}

export default function Admin() {
  const [tab, setTab] = useState('overview')
  const { allProducts, categories, rate } = useProducts()
  const gate = useCatalogGate()
  const orders = useAllOrders()
  const sorted = useMemo(() => [...allProducts].sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name)), [allProducts])
  if (gate) return gate
  return (
    <div className="container-page py-8">
      <div className="mb-6"><h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Admin dashboard</h1><p className="mt-1 text-sm text-slate-500">Manage products, prices, stock and orders for TheShopNest.</p></div>
      <div className="mb-6 flex gap-1 overflow-x-auto rounded-full bg-white p-1 shadow-sm ring-1 ring-slate-200 sm:inline-flex" role="tablist">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${tab === id ? 'bg-brand-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}><Icon className="size-4" /> {label}</button>
        ))}
      </div>
      {tab === 'overview' && <Overview orders={orders} products={allProducts} rate={rate} go={setTab} />}
      {tab === 'orders' && <Orders orders={orders} />}
      {tab === 'products' && <Products products={sorted} categories={categories} />}
      {tab === 'add' && <AddProduct categories={categories} go={setTab} />}
    </div>
  )
}
