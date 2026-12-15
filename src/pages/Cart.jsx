import { Link, useNavigate } from 'react-router-dom'
import { Trash2, ShoppingBag, Lock, Truck } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import QuantityStepper from '../components/QuantityStepper'
import ProductCard from '../components/ProductCard'
import { formatMoney } from '../lib/format'
import { FREE_DELIVERY_THRESHOLD } from '../lib/shipping'
import { useProducts } from '../context/ProductsContext'
import { useCatalogGate } from '../components/CatalogStatus'

export default function Cart() {
  const { items, count, subtotal, update, remove } = useCart()
  const { user } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const { products } = useProducts()
  const gate = useCatalogGate()
  if (gate) return gate

  if (items.length === 0)
    return (
      <div className="container-page py-16">
        <div className="card mx-auto flex max-w-xl flex-col items-center px-6 py-14 text-center">
          <span className="grid size-20 place-items-center rounded-full bg-accent-50 text-accent-500"><ShoppingBag className="size-10" /></span>
          <h1 className="mt-6 text-2xl font-bold text-slate-900">Your cart is empty</h1>
          <p className="mt-2 text-slate-500">Looks like you haven't added anything yet. Let's fix that.</p>
          <Link to="/shop" className="btn-primary mt-8 px-8 py-3">Start shopping</Link>
          {!user && <p className="mt-4 text-sm text-slate-500">Have an account? <Link to="/login" className="font-semibold text-brand-600 hover:underline">Sign in</Link> to see your saved cart.</p>}
        </div>
        <section className="mt-14">
          <h2 className="mb-5 text-xl font-bold text-slate-900">Popular right now</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{[...products].sort((a, b) => b.rating.stars - a.rating.stars).slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      </div>
    )

  const onRemove = (item) => {
    remove(item.productId)
    toast(`Removed "${item.product.name}"`)
  }

  return (
    <div className="container-page py-8">
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Shopping cart <span className="text-lg font-medium text-slate-400">({count} {count === 1 ? 'item' : 'items'})</span></h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <ul className="card divide-y divide-slate-100 lg:col-span-8">
          {items.map((item) => (
            <li key={item.productId} className="flex gap-4 p-4 sm:p-6">
              <Link to={`/product/${item.product.slug}`} className="grid size-24 shrink-0 place-items-center rounded-xl bg-slate-50 p-2 sm:size-28"><img src={item.product.image} alt="" className="max-h-full object-contain" /></Link>
              <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:justify-between">
                <div className="space-y-1">
                  <Link to={`/product/${item.product.slug}`} className="font-medium text-slate-900 hover:text-brand-600">{item.product.name}</Link>
                  <p className="text-xs text-emerald-600">In stock</p>
                  <p className="text-xs text-slate-500">{formatMoney(item.product.priceKobo)} each</p>
                  <div className="flex items-center gap-4 pt-2">
                    <QuantityStepper value={item.quantity} onChange={(q) => update(item.productId, q)} />
                    <button onClick={() => onRemove(item)} className="flex items-center gap-1 text-sm text-slate-500 hover:text-red-600"><Trash2 className="size-4" /> Remove</button>
                  </div>
                </div>
                <p className="text-lg font-bold text-slate-900">{formatMoney(item.product.priceKobo * item.quantity)}</p>
              </div>
            </li>
          ))}
        </ul>

        <aside className="lg:col-span-4">
          <div className="card sticky top-32 space-y-4 p-5 sm:p-6">
            {subtotal >= FREE_DELIVERY_THRESHOLD ? (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700"><Truck className="size-4 shrink-0" /> Your order qualifies for FREE standard delivery.</div>
            ) : (
              <div className="rounded-xl bg-accent-50 p-3 text-sm text-accent-700">
                <p className="flex items-center gap-2"><Truck className="size-4 shrink-0" /> Add {formatMoney(FREE_DELIVERY_THRESHOLD - subtotal)} more for FREE delivery.</p>
                <div className="mt-2 h-1.5 rounded-full bg-accent-100"><div className="h-full rounded-full bg-accent-500" style={{ width: `${(subtotal / FREE_DELIVERY_THRESHOLD) * 100}%` }} /></div>
              </div>
            )}
            <div className="flex justify-between text-sm"><span className="text-slate-600">Subtotal ({count} items)</span><span className="font-semibold">{formatMoney(subtotal)}</span></div>
            <div className="flex justify-between text-sm"><span className="text-slate-600">Delivery</span><span className="text-right text-slate-500">Calculated at checkout</span></div>
            <div className="flex justify-between border-t border-slate-200 pt-4 text-lg font-bold"><span>Estimated total</span><span>{formatMoney(subtotal)}</span></div>
            <button onClick={() => navigate('/checkout')} className="btn-primary w-full py-3 text-base"><Lock className="size-4" /> Proceed to checkout</button>
            {!user && <p className="text-center text-xs text-slate-500">You'll be asked to sign in before checkout. Your cart will be saved.</p>}
            <Link to="/shop" className="block text-center text-sm font-semibold text-brand-600 hover:underline">Continue shopping</Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
