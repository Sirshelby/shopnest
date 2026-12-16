import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ChevronRight, Truck, RotateCcw, ShieldCheck, Check, Heart, Scale, BadgeCheck } from 'lucide-react'
import { useShopper } from '../context/ShopperContext'
import ReviewForm from '../components/ReviewForm'
import { useProducts } from '../context/ProductsContext'
import { useCatalogGate } from '../components/CatalogStatus'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import Rating from '../components/Rating'
import Price from '../components/Price'
import QuantityStepper from '../components/QuantityStepper'
import ProductCard from '../components/ProductCard'
import NotFound from './NotFound'
import { addDays, formatDate } from '../lib/format'
import { FREE_DELIVERY_THRESHOLD } from '../lib/shipping'

export default function ProductDetail() {
  const { slug } = useParams()
  const { products, bySlug } = useProducts()
  const gate = useCatalogGate()
  const product = bySlug[slug]
  const [qty, setQty] = useState(1)
  const [shown, setShown] = useState(0)
  const { add } = useCart()
  const toast = useToast()
  const navigate = useNavigate()
  const { inWishlist, toggleWishlist, inCompare, toggleCompare, compare, addRecent } = useShopper()
  const productId = product?.id
  useEffect(() => { if (productId) addRecent(productId) }, [productId, addRecent])
  useEffect(() => { setShown(0); setQty(1) }, [productId])
  if (gate) return gate
  if (!product) return <NotFound />

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
  const lowStock = product.stock <= 5
  const soldOut = product.stock <= 0
  const photo = product.images?.[shown] ?? product.image
  const onAdd = () => { add(product.id, qty); toast(`Added ${qty} × "${product.name}" to cart`) }
  const onBuy = () => { add(product.id, qty); navigate('/cart') }
  const saved = inWishlist(product.id)
  const comparing = inCompare(product.id)
  const onSave = () => toast(toggleWishlist(product.id) ? 'Saved to your wishlist' : 'Removed from your wishlist')
  const onCompare = () => toast(toggleCompare(product.id) ? 'Added to compare' : 'Removed from compare')

  return (
    <div className="container-page py-6">
      <nav className="mb-6 flex flex-wrap items-center gap-1 text-sm text-slate-500" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-brand-600">Home</Link><ChevronRight className="size-4" />
        <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-brand-600">{product.category}</Link><ChevronRight className="size-4" />
        <span className="truncate text-slate-700">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
        <div className="card relative grid aspect-square place-items-center p-10">
          <img src={photo} alt={product.name} className="max-h-full w-full object-contain" />
          <button onClick={onSave} aria-pressed={saved} className={`absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white shadow ring-1 ring-slate-200 ${saved ? 'text-red-500' : 'text-slate-500 hover:text-red-500'}`} aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}><Heart className={`size-5 ${saved ? 'fill-current' : ''}`} /></button>
        </div>
        {product.images?.length > 1 && (
          <div className="mt-3 flex gap-3">
            {product.images.map((src, i) => (
              <button key={src} onClick={() => setShown(i)} aria-label={`Show photo ${i + 1}`} className={`grid size-20 place-items-center rounded-xl bg-white p-1.5 ring-2 ${i === shown ? 'ring-accent-500' : 'ring-slate-200 hover:ring-slate-300'}`}>
                <img src={src} alt="" className="max-h-full object-contain" />
              </button>
            ))}
          </div>
        )}
        </div>

        <div className="lg:col-span-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">{product.category}</p>
          <h1 className="mt-2 text-2xl font-bold leading-snug text-slate-900 sm:text-3xl">{product.name}</h1>
          <div className="mt-3 flex items-center gap-3"><Rating stars={product.rating.stars} size="lg" /><span className="text-sm text-slate-500">{product.rating.stars} · {product.rating.count} reviews</span></div>
          {product.bestseller && <span className="mt-3 inline-block rounded-md bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800">#1 Bestseller in {product.category}</span>}

          <div className="mt-6 border-t border-slate-200 pt-6"><Price product={product} large /><p className="mt-1 text-xs text-slate-500">VAT included. Pay with card or on delivery.</p></div>
          <p className="mt-5 leading-relaxed text-slate-600">{product.description}</p>
          <ul className="mt-4 space-y-2">
            {product.features.map((f) => <li key={f} className="flex items-start gap-2 text-sm text-slate-700"><Check className="mt-0.5 size-4 shrink-0 text-emerald-500" />{f}</li>)}
          </ul>

          <div className="card mt-6 space-y-4 p-5">
            <p className={`text-sm font-semibold ${lowStock ? 'text-red-600' : 'text-emerald-600'}`}>{soldOut ? 'Out of stock' : lowStock ? `Only ${product.stock} left in stock, order soon` : 'In stock'}</p>
            <p className="flex items-start gap-2 text-sm text-slate-600"><Truck className="mt-0.5 size-4 shrink-0 text-brand-600" /><span>{product.priceKobo >= FREE_DELIVERY_THRESHOLD ? 'FREE delivery' : 'Delivery'} by <span className="font-semibold text-slate-900">{formatDate(addDays(new Date(), 5), { weekday: 'long', month: 'long', day: 'numeric' })}</span> anywhere in Nigeria. Next-day in Lagos & Abuja.</span></p>
            <div className="grid grid-cols-2 items-center gap-3 sm:flex">
              <div className="col-span-2 sm:col-span-1"><QuantityStepper value={qty} onChange={setQty} max={Math.max(1, Math.min(10, product.stock))} /></div>
              <button onClick={onAdd} disabled={soldOut} className="btn-primary flex-1 whitespace-nowrap py-3">Add to cart</button>
              <button onClick={onBuy} disabled={soldOut} className="btn-dark flex-1 whitespace-nowrap py-3">Buy now</button>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <button onClick={onSave} className={`flex items-center gap-1.5 font-medium ${saved ? 'text-red-600' : 'text-slate-600 hover:text-red-600'}`}><Heart className={`size-4 ${saved ? 'fill-current' : ''}`} /> {saved ? 'Saved' : 'Save for later'}</button>
              <button onClick={onCompare} className={`flex items-center gap-1.5 font-medium ${comparing ? 'text-brand-700' : 'text-slate-600 hover:text-brand-700'}`}><Scale className="size-4" /> {comparing ? 'In compare list' : 'Compare'}</button>
              {compare.length > 1 && <Link to="/compare" className="font-semibold text-brand-600 hover:underline">View comparison ({compare.length})</Link>}
            </div>
            <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-xs text-slate-600">
              <span className="flex items-center gap-2"><RotateCcw className="size-4 text-slate-400" /> 7-day free returns</span>
              <span className="flex items-center gap-2"><ShieldCheck className="size-4 text-slate-400" /> 1-year warranty</span>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="mb-5 text-xl font-bold text-slate-900">Customer reviews {product.reviews?.length > 0 && <span className="text-base font-medium text-slate-400">({product.reviews.length})</span>}</h2>
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:order-2"><ReviewForm product={product} /></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {product.reviews?.map((r, i) => (
              <div key={i} className="card p-5">
                <Rating stars={r.rating} />
                <p className="mt-3 text-sm text-slate-700">"{r.comment}"</p>
                <p className="mt-3 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500">{r.name} · {formatDate(r.date)}{r.verified && <span className="flex items-center gap-1 text-emerald-700"><BadgeCheck className="size-3.5" /> Verified buyer</span>}</p>
              </div>
            ))}
            {!product.reviews?.length && <p className="text-sm text-slate-500">No reviews yet.</p>}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-5 text-xl font-bold text-slate-900">You might also like</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      )}
    </div>
  )
}
