export const formatMoney = (cents) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100)

export const formatDate = (iso, opts = { month: 'short', day: 'numeric', year: 'numeric' }) =>
  new Date(iso).toLocaleDateString('en-US', opts)

export const addDays = (date, days) => {
  const d = new Date(date)
  d.setDate(d.getDate() + days)
  return d
}

// Derive a realistic status from the time since the order was placed.
export function orderStatus(order) {
  const placed = new Date(order.placedAt).getTime()
  const eta = new Date(order.delivery.estimatedDate).getTime()
  const now = Date.now()
  if (now >= eta) return { label: 'Delivered', step: 3, tone: 'bg-emerald-100 text-emerald-800' }
  const progress = (now - placed) / (eta - placed)
  if (progress > 0.4) return { label: 'Out for delivery', step: 2, tone: 'bg-brand-100 text-brand-800' }
  if (now - placed > 60 * 60 * 1000) return { label: 'Shipped', step: 1, tone: 'bg-brand-100 text-brand-800' }
  return { label: 'Processing', step: 0, tone: 'bg-amber-100 text-amber-800' }
}
