import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Package, RotateCcw, Search } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { getOrders } from '../lib/db'
import { formatDate, formatMoney, orderStatus } from '../lib/format'
import OrderProgress from '../components/OrderProgress'

export default function Orders() {
  const { user } = useAuth()
  const { add } = useCart()
  const toast = useToast()
  const orders = useMemo(() => getOrders(user.id), [user.id])
  const [q, setQ] = useState('')
  const shown = orders.filter((o) => !q || o.id.toLowerCase().includes(q.toLowerCase()) || o.items.some((i) => i.name.toLowerCase().includes(q.toLowerCase())))

  const buyAgain = (item) => { add(item.productId, 1); toast(`Added "${item.name}" to cart`) }

  return (
    <div className="container-page max-w-5xl py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Your orders</h1><p className="mt-1 text-sm text-slate-500">{orders.length} {orders.length === 1 ? 'order' : 'orders'} placed</p></div>
        {orders.length > 0 && <div className="relative w-full sm:w-72"><Search className="absolute left-3 top-3 size-4 text-slate-400" /><input className="input pl-9" placeholder="Search orders" value={q} onChange={(e) => setQ(e.target.value)} /></div>}
      </div>

      {orders.length === 0 ? (
        <div className="card flex flex-col items-center px-6 py-16 text-center">
          <span className="grid size-20 place-items-center rounded-full bg-brand-50 text-brand-600"><Package className="size-10" /></span>
          <p className="mt-6 text-xl font-bold text-slate-900">No orders yet</p>
          <p className="mt-1 text-slate-500">When you place an order, it will show up here.</p>
          <Link to="/shop" className="btn-primary mt-8">Start shopping</Link>
        </div>
      ) : (
        <div className="space-y-6">
          {shown.map((o) => {
            const status = orderStatus(o)
            return (
              <article key={o.id} className="card overflow-hidden">
                <header className="grid grid-cols-2 gap-4 border-b border-slate-200 bg-slate-50 px-6 py-4 text-sm sm:grid-cols-4">
                  <div><p className="text-xs uppercase tracking-wide text-slate-500">Order placed</p><p className="font-medium text-slate-900">{formatDate(o.placedAt)}</p></div>
                  <div><p className="text-xs uppercase tracking-wide text-slate-500">Total</p><p className="font-medium text-slate-900">{formatMoney(o.totals.total)}</p></div>
                  <div><p className="text-xs uppercase tracking-wide text-slate-500">Ship to</p><p className="truncate font-medium text-slate-900">{o.shippingAddress.fullName}</p></div>
                  <div className="sm:text-right"><p className="text-xs uppercase tracking-wide text-slate-500">Order #</p><p className="font-medium text-slate-900">{o.id}</p></div>
                </header>
                <div className="p-6">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-slate-900">{status.step < 0 ? 'Cancelled' : `${status.step === 3 ? 'Delivered' : 'Arriving'} ${formatDate(o.delivery.estimatedDate, { weekday: 'long', month: 'long', day: 'numeric' })}`}</p>
                      {status.updatedAt && <p className="text-xs text-slate-500">Updated by TheShopNest {formatDate(status.updatedAt, { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</p>}
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${status.tone}`}>{status.label}</span>
                  </div>
                  <OrderProgress step={status.step} />
                  <ul className="mt-6 divide-y divide-slate-100">
                    {o.items.map((i) => (
                      <li key={i.productId} className="grid grid-cols-[4rem_1fr] items-center gap-x-4 gap-y-3 py-4 sm:flex">
                        <Link to={`/product/${i.slug}`} className="grid size-16 place-items-center rounded-xl bg-slate-50 p-2 sm:size-20"><img src={i.image} alt="" className="max-h-full object-contain" /></Link>
                        <div className="min-w-0 flex-1">
                          <Link to={`/product/${i.slug}`} className="font-medium text-slate-900 hover:text-brand-600">{i.name}</Link>
                          <p className="text-sm text-slate-500">Qty {i.quantity} · {formatMoney(i.priceKobo ?? 0)} each</p>
                        </div>
                        <button onClick={() => buyAgain(i)} className="btn-outline col-span-2 py-2 sm:col-span-1"><RotateCcw className="size-4" /> Buy it again</button>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
          {shown.length === 0 && <p className="py-10 text-center text-slate-500">No orders match "{q}".</p>}
        </div>
      )}
    </div>
  )
}
