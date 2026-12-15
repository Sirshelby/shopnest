import { Link, useParams } from 'react-router-dom'
import { CheckCircle2, Package, MapPin, CreditCard } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { getOrder } from '../lib/db'
import { formatDate, formatMoney } from '../lib/format'
import NotFound from './NotFound'

export default function OrderConfirmation() {
  const { id } = useParams()
  const { user } = useAuth()
  const order = getOrder(user.id, id)
  if (!order) return <NotFound />
  const a = order.shippingAddress
  return (
    <div className="container-page max-w-3xl py-10">
      <div className="card animate-fade-up overflow-hidden">
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 px-5 py-8 text-center text-white sm:px-6 sm:py-10">
          <CheckCircle2 className="mx-auto size-14" />
          <h1 className="mt-4 text-2xl font-bold sm:text-3xl">Thank you, {user.name.split(' ')[0]}! Your order is placed.</h1>
          <p className="mt-2 text-brand-100">Order <span className="font-semibold">{order.id}</span> · Arriving {formatDate(order.delivery.estimatedDate, { weekday: 'long', month: 'long', day: 'numeric' })}</p>
        </div>
        <div className="grid gap-5 p-5 sm:grid-cols-3 sm:gap-6 sm:p-6">
          <div><p className="mb-1 flex items-center gap-2 text-sm font-semibold text-slate-900"><MapPin className="size-4" /> Shipping to</p><p className="text-sm text-slate-600">{a.fullName}<br />{a.address}{a.landmark && <><br />Near {a.landmark}</>}<br />{a.city}, {a.state}<br />{a.phone}</p></div>
          <div><p className="mb-1 flex items-center gap-2 text-sm font-semibold text-slate-900"><Package className="size-4" /> Delivery</p><p className="text-sm text-slate-600">{order.delivery.label} ({order.delivery.deliveryDays} {order.delivery.deliveryDays === 1 ? 'day' : 'days'})</p></div>
          <div><p className="mb-1 flex items-center gap-2 text-sm font-semibold text-slate-900"><CreditCard className="size-4" /> Payment</p><p className="text-sm text-slate-600">{order.payment.label}</p></div>
        </div>
        <ul className="divide-y divide-slate-100 border-t border-slate-100 px-5 sm:px-6">
          {order.items.map((i) => (
            <li key={i.productId} className="flex items-center gap-4 py-4">
              <img src={i.image} alt="" className="size-14 rounded-lg bg-slate-50 object-contain p-1" />
              <div className="min-w-0 flex-1"><p className="text-sm font-medium text-slate-900">{i.name}</p><p className="text-xs text-slate-500">Qty {i.quantity}</p></div>
              <p className="shrink-0 text-sm font-semibold">{formatMoney(i.priceKobo * i.quantity)}</p>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-5 py-4 sm:px-6"><span className="font-semibold">Order total</span><span className="text-xl font-bold">{formatMoney(order.totals.total)}</span></div>
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/orders" className="btn-dark">View your orders</Link>
        <Link to="/shop" className="btn-outline">Continue shopping</Link>
      </div>
    </div>
  )
}
