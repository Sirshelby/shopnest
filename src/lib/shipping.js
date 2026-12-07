export const deliveryOptions = [
  { id: 'standard', label: 'Standard', deliveryDays: 7, priceCents: 0 },
  { id: 'express', label: 'Express', deliveryDays: 3, priceCents: 499 },
  { id: 'nextday', label: 'Next day', deliveryDays: 1, priceCents: 999 },
]
export const TAX_RATE = 0.1
export const FREE_SHIPPING_THRESHOLD = 3500 // shown as a perk on standard shipping

export function calcTotals(items, deliveryId = 'standard', promo = null) {
  const subtotal = items.reduce((s, i) => s + i.product.priceCents * i.quantity, 0)
  const shipping = deliveryOptions.find((o) => o.id === deliveryId)?.priceCents ?? 0
  const discount = promo ? Math.round(subtotal * promo.percent) : 0
  const taxable = subtotal - discount + shipping
  const tax = Math.round(taxable * TAX_RATE)
  return { subtotal, shipping, discount, tax, total: taxable + tax }
}

export const PROMO_CODES = { WELCOME10: { code: 'WELCOME10', percent: 0.1, label: '10% off your order' } }
