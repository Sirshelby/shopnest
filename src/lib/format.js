const naira = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', minimumFractionDigits: 0, maximumFractionDigits: 0 })
// Amounts are stored in kobo (₦1 = 100 kobo).
export const formatMoney = (kobo) => naira.format(Math.round(kobo / 100))

export const formatDate = (iso, opts = { month: 'short', day: 'numeric', year: 'numeric' }) =>
  new Date(iso).toLocaleDateString('en-NG', opts)

export const addDays = (date, days) => {
  const d = new Date(date)
  d.setDate(d.getDate() + days)
  return d
}

export const ORDER_STATUSES = ['Processing', 'Shipped', 'Out for delivery', 'Delivered', 'Cancelled']
const TONES = {
  Processing: 'bg-amber-100 text-amber-800',
  Shipped: 'bg-brand-100 text-brand-800',
  'Out for delivery': 'bg-brand-100 text-brand-800',
  Delivered: 'bg-emerald-100 text-emerald-800',
  Cancelled: 'bg-red-100 text-red-700',
}

// Staff set the status from the admin dashboard. Until they do, estimate it from the
// time since the order was placed.
export function orderStatus(order) {
  if (order.statusByStaff && TONES[order.status]) {
    const step = order.status === 'Cancelled' ? -1 : ORDER_STATUSES.indexOf(order.status)
    return { label: order.status, step, tone: TONES[order.status], updatedAt: order.statusSetAt }
  }
  const placed = new Date(order.placedAt).getTime()
  const eta = new Date(order.delivery.estimatedDate).getTime()
  const now = Date.now()
  if (now >= eta) return { label: 'Delivered', step: 3, tone: 'bg-emerald-100 text-emerald-800' }
  const progress = (now - placed) / (eta - placed)
  if (progress > 0.4) return { label: 'Out for delivery', step: 2, tone: 'bg-brand-100 text-brand-800' }
  if (now - placed > 60 * 60 * 1000) return { label: 'Shipped', step: 1, tone: 'bg-brand-100 text-brand-800' }
  return { label: 'Processing', step: 0, tone: 'bg-amber-100 text-amber-800' }
}
