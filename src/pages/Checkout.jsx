import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Lock, CreditCard, Tag, Loader2, Banknote, ShieldCheck } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useCatalogGate } from '../components/CatalogStatus'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { deliveryOptions, deliveryPrice, calcTotals, PROMO_CODES, NIGERIAN_STATES, FREE_DELIVERY_THRESHOLD } from '../lib/shipping'
import { placeOrder } from '../lib/db'
import { addDays, formatDate, formatMoney } from '../lib/format'

function Step({ n, title, children }) {
  return (
    <section className="card p-5 sm:p-6">
      <h2 className="mb-5 flex items-center gap-3 text-lg font-bold text-slate-900"><span className="grid size-7 place-items-center rounded-full bg-brand-900 text-sm text-white">{n}</span>{title}</h2>
      {children}
    </section>
  )
}

export default function Checkout() {
  const { items, count, clear } = useCart()
  const gate = useCatalogGate()
  const { user } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const [delivery, setDelivery] = useState('standard')
  const [promoInput, setPromoInput] = useState('')
  const [promo, setPromo] = useState(null)
  const [placing, setPlacing] = useState(false)
  const [errors, setErrors] = useState({})
  const [payMethod, setPayMethod] = useState('card') // card | pod (pay on delivery)
  const [paystack, setPaystack] = useState(false) // online payments switched on by the server
  useEffect(() => {
    fetch('/api/config').then((r) => r.json()).then((c) => setPaystack(!!c.paystack)).catch(() => {})
  }, [])
  const [form, setForm] = useState({ fullName: user.name, address: '', city: '', state: '', phone: '', landmark: '', cardName: user.name, cardNumber: '', expiry: '', cvc: '' })

  if (gate) return gate
  if (items.length === 0 && !placing) return <Navigate to="/cart" replace />
  const totals = calcTotals(items, delivery, promo)
  const option = deliveryOptions.find((o) => o.id === delivery)
  const field = (name) => ({ name, value: form[name], onChange: (e) => setForm((f) => ({ ...f, [name]: e.target.value })) })
  const err = (name) => errors[name] && <p className="mt-1 text-xs text-red-600">{errors[name]}</p>

  const applyPromo = () => {
    const p = PROMO_CODES[promoInput.trim().toUpperCase()]
    if (p) { setPromo(p); toast(`Promo applied: ${p.label}`) } else toast('That promo code is not valid', 'error')
  }

  const validate = () => {
    const e = {}
    for (const k of ['fullName', 'address', 'city', 'state', 'phone']) if (!form[k].trim()) e[k] = 'Required'
    const phone = form.phone.replace(/[\s-]/g, '')
    if (phone && !/^(\+?234|0)[789][01]\d{8}$/.test(phone)) e.phone = 'Enter a valid Nigerian number, e.g. 0803 123 4567'
    if (payMethod === 'card' && !paystack) {
      if (!form.cardName.trim()) e.cardName = 'Required'
      if (form.cardNumber.replace(/\s/g, '').length < 16) e.cardNumber = 'Enter a valid card number'
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry)) e.expiry = 'Use MM/YY'
      if (!/^\d{3,4}$/.test(form.cvc)) e.cvc = '3 or 4 digits'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const finish = async (payment) => {
    const order = await placeOrder(user.id, {
      items: items.map((i) => ({ productId: i.productId, name: i.product.name, image: i.product.image, slug: i.product.slug, priceKobo: i.product.priceKobo, quantity: i.quantity })),
      delivery: { ...option, priceKobo: totals.shipping, estimatedDate: addDays(new Date(), option.deliveryDays).toISOString() },
      shippingAddress: { fullName: form.fullName, address: form.address, landmark: form.landmark, city: form.city, state: form.state, phone: form.phone },
      payment,
      promo: promo?.code ?? null,
      totals,
    })
    clear()
    navigate(`/order/${order.id}`, { replace: true })
  }

  // Paystack: the server starts the transaction, the shopper pays in Paystack's window
  // (card, bank transfer or USSD), then the server confirms it with Paystack.
  const payOnline = async () => {
    const res = await fetch('/api/paystack/init', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: user.email, amountKobo: totals.total, metadata: { customer: form.fullName, phone: form.phone, items: count } }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data.error ?? 'Could not start the payment.')
    const { default: PaystackPop } = await import('@paystack/inline-js')
    new PaystackPop().resumeTransaction(data.accessCode, {
      onSuccess: async ({ reference }) => {
        try {
          const v = await fetch(`/api/paystack/verify/${encodeURIComponent(reference)}`).then((r) => r.json())
          if (!v.paid || v.amountKobo !== totals.total) throw new Error('We could not confirm your payment. If you were charged, contact us with reference ' + reference)
          await finish({ method: 'paystack', reference, label: `Paid online with Paystack${v.channel ? ` (${v.channel.replace('_', ' ')})` : ''}` })
        } catch (e) {
          toast(e.message, 'error')
          setPlacing(false)
        }
      },
      onCancel: () => { toast('Payment cancelled. Your cart is still saved.', 'error'); setPlacing(false) },
      onError: ({ message }) => { toast(message || 'Payment could not load', 'error'); setPlacing(false) },
    })
  }

  const submit = async (ev) => {
    ev.preventDefault()
    if (!validate()) { toast('Please fix the highlighted fields', 'error'); return }
    setPlacing(true)
    try {
      if (payMethod === 'card' && paystack) return await payOnline()
      await finish(payMethod === 'card' ? { method: 'card', label: `Card ending ${form.cardNumber.replace(/\s/g, '').slice(-4)}` } : { method: 'pod', label: 'Pay on delivery (cash, transfer or POS)' })
    } catch (e) {
      toast(e.message || 'Something went wrong', 'error')
      setPlacing(false)
    }
  }

  const formatCard = (v) => v.replace(/\D/g, '').slice(0, 19).replace(/(.{4})/g, '$1 ').trim()
  const formatExpiry = (v) => { const d = v.replace(/\D/g, '').slice(0, 4); return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d }

  return (
    <div className="container-page py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Checkout</h1>
        <span className="flex items-center gap-1 text-sm text-slate-500"><Lock className="size-4" /> Secure checkout</span>
      </div>
      <form onSubmit={submit} noValidate className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          <Step n={1} title="Delivery address">
            <div className="grid gap-4 sm:grid-cols-6">
              <div className="sm:col-span-3"><label className="label">Full name</label><input className="input" autoComplete="name" {...field('fullName')} />{err('fullName')}</div>
              <div className="sm:col-span-3"><label className="label">Phone number</label><input className="input" type="tel" autoComplete="tel" placeholder="0803 123 4567" {...field('phone')} />{err('phone')}</div>
              <div className="sm:col-span-6"><label className="label">Street address</label><input className="input" autoComplete="street-address" placeholder="12 Admiralty Way, Lekki Phase 1" {...field('address')} />{err('address')}</div>
              <div className="sm:col-span-6"><label className="label">Nearest landmark <span className="font-normal text-slate-400">(optional)</span></label><input className="input" placeholder="e.g. opposite the filling station" {...field('landmark')} /></div>
              <div className="sm:col-span-3"><label className="label">City / LGA</label><input className="input" autoComplete="address-level2" placeholder="e.g. Ikeja" {...field('city')} />{err('city')}</div>
              <div className="sm:col-span-3"><label className="label">State</label>
                <select className="input" autoComplete="address-level1" {...field('state')}>
                  <option value="">Select state</option>
                  {NIGERIAN_STATES.map((st) => <option key={st}>{st}</option>)}
                </select>{err('state')}
              </div>
            </div>
          </Step>

          <Step n={2} title="Delivery speed">
            <div className="grid gap-3 sm:grid-cols-3">
              {deliveryOptions.map((o) => (
                <label key={o.id} className={`cursor-pointer rounded-xl border-2 p-4 transition ${delivery === o.id ? 'border-accent-500 bg-accent-50' : 'border-slate-200 hover:border-slate-300'}`}>
                  <input type="radio" name="delivery" className="sr-only" checked={delivery === o.id} onChange={() => setDelivery(o.id)} />
                  <p className="font-semibold text-slate-900">{o.label}</p>
                  <p className="text-xs text-slate-500">{o.note}</p>
                  <p className="mt-1 text-sm text-emerald-700">Arrives {formatDate(addDays(new Date(), o.deliveryDays), { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                  <p className="mt-1 text-sm font-medium text-slate-600">{deliveryPrice(o, totals.subtotal) ? formatMoney(deliveryPrice(o, totals.subtotal)) : 'FREE'}</p>
                </label>
              ))}
            </div>
            {totals.subtotal < FREE_DELIVERY_THRESHOLD && <p className="mt-3 text-xs text-slate-500">Add {formatMoney(FREE_DELIVERY_THRESHOLD - totals.subtotal)} more to get free standard delivery.</p>}
          </Step>

          <Step n={3} title="Payment">
            <div className="mb-5 grid gap-3 sm:grid-cols-2">
              {[paystack ? { id: 'card', icon: CreditCard, title: 'Pay online', text: 'Card, bank transfer or USSD' } : { id: 'card', icon: CreditCard, title: 'Pay with card', text: 'Verve, Mastercard or Visa' }, { id: 'pod', icon: Banknote, title: 'Pay on delivery', text: 'Cash, transfer or POS when it arrives' }].map(({ id, icon: Icon, title, text }) => (
                <label key={id} className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-4 transition ${payMethod === id ? 'border-accent-500 bg-accent-50' : 'border-slate-200 hover:border-slate-300'}`}>
                  <input type="radio" name="pay" className="sr-only" checked={payMethod === id} onChange={() => setPayMethod(id)} />
                  <Icon className="size-6 shrink-0 text-brand-700" />
                  <span><span className="block font-semibold text-slate-900">{title}</span><span className="text-xs text-slate-500">{text}</span></span>
                </label>
              ))}
            </div>
            {payMethod === 'card' && paystack ? (
              <p className="flex items-start gap-2 rounded-xl bg-brand-50 p-4 text-sm text-brand-800"><ShieldCheck className="mt-0.5 size-4 shrink-0" /> When you tap Pay, a secure Paystack window opens. Pay {formatMoney(totals.total)} by card, bank transfer or USSD, and your order is placed as soon as the payment is confirmed.</p>
            ) : payMethod === 'card' ? (
              <>
                <div className="grid gap-4 sm:grid-cols-6">
                  <div className="sm:col-span-6"><label className="label">Name on card</label><input className="input" autoComplete="cc-name" {...field('cardName')} />{err('cardName')}</div>
                  <div className="sm:col-span-6"><label className="label">Card number</label><input className="input" inputMode="numeric" autoComplete="cc-number" placeholder="0000 0000 0000 0000" value={form.cardNumber} onChange={(e) => setForm((f) => ({ ...f, cardNumber: formatCard(e.target.value) }))} />{err('cardNumber')}</div>
                  <div className="sm:col-span-3"><label className="label">Expiry</label><input className="input" placeholder="MM/YY" autoComplete="cc-exp" value={form.expiry} onChange={(e) => setForm((f) => ({ ...f, expiry: formatExpiry(e.target.value) }))} />{err('expiry')}</div>
                  <div className="sm:col-span-3"><label className="label">CVV</label><input className="input" inputMode="numeric" maxLength={4} autoComplete="cc-csc" {...field('cvc')} />{err('cvc')}</div>
                </div>
              </>
            ) : (
              <p className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">You'll pay {formatMoney(totals.total)} when your order arrives. Our rider accepts cash, bank transfer and POS.</p>
            )}
          </Step>
        </div>

        <aside className="lg:col-span-4">
          <div className="card sticky top-32 p-5 sm:p-6">
            <h2 className="text-lg font-bold text-slate-900">Order summary</h2>
            <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
              {items.map((i) => (
                <li key={i.productId} className="flex items-center gap-3">
                  <span className="relative grid size-14 shrink-0 place-items-center rounded-lg bg-slate-50 p-1"><img src={i.product.image} alt="" className="max-h-full object-contain" /><span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-slate-700 text-[10px] font-bold text-white">{i.quantity}</span></span>
                  <span className="line-clamp-2 flex-1 text-sm text-slate-700">{i.product.name}</span>
                  <span className="text-sm font-semibold">{formatMoney(i.product.priceKobo * i.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex gap-2">
              <div className="relative flex-1"><Tag className="absolute left-3 top-3 size-4 text-slate-400" /><input className="input pl-9" placeholder="Promo code" value={promoInput} onChange={(e) => setPromoInput(e.target.value)} disabled={!!promo} /></div>
              <button type="button" onClick={applyPromo} disabled={!!promo || !promoInput} className="btn-outline">Apply</button>
            </div>
            <dl className="mt-5 space-y-2 border-t border-slate-200 pt-5 text-sm">
              <div className="flex justify-between"><dt className="text-slate-600">Items ({count})</dt><dd>{formatMoney(totals.subtotal)}</dd></div>
              {totals.discount > 0 && <div className="flex justify-between text-emerald-700"><dt>Promo ({promo.code})</dt><dd>-{formatMoney(totals.discount)}</dd></div>}
              <div className="flex justify-between"><dt className="text-slate-600">Delivery</dt><dd>{totals.shipping ? formatMoney(totals.shipping) : 'FREE'}</dd></div>
              <div className="flex justify-between border-t border-slate-200 pt-3 text-lg font-bold text-slate-900"><dt>Order total</dt><dd>{formatMoney(totals.total)}</dd></div>
              <p className="text-right text-xs text-slate-500">Includes VAT (7.5%) of {formatMoney(totals.vat)}</p>
            </dl>
            <button disabled={placing} className="btn-primary mt-6 w-full py-3 text-base">{placing ? <><Loader2 className="size-4 animate-spin" /> {payMethod === 'card' && paystack ? 'Waiting for payment…' : 'Placing order…'}</> : <>{payMethod === 'card' ? 'Pay' : 'Place order'} · {formatMoney(totals.total)}</>}</button>
            <p className="mt-3 text-center text-xs text-slate-500">By placing your order you agree to our terms. <Link to="/cart" className="text-brand-600 hover:underline">Edit cart</Link></p>
          </div>
        </aside>
      </form>
    </div>
  )
}
