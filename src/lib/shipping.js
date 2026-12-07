// Prices are in kobo (₦1 = 100 kobo).
export const FREE_DELIVERY_THRESHOLD = 150_000_00 // free standard delivery on orders from ₦150,000
export const VAT_RATE = 0.075 // Nigerian VAT, already included in product prices

export const deliveryOptions = [
  { id: 'standard', label: 'Standard delivery', note: 'Nationwide', deliveryDays: 5, priceKobo: 3_500_00 },
  { id: 'express', label: 'Express delivery', note: 'Nationwide', deliveryDays: 2, priceKobo: 7_500_00 },
  { id: 'nextday', label: 'Next-day delivery', note: 'Lagos & Abuja only', deliveryDays: 1, priceKobo: 10_000_00 },
]

export function deliveryPrice(option, subtotal) {
  return option.id === 'standard' && subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : option.priceKobo
}

export function calcTotals(items, deliveryId = 'standard', promo = null) {
  const subtotal = items.reduce((s, i) => s + i.product.priceKobo * i.quantity, 0)
  const option = deliveryOptions.find((o) => o.id === deliveryId) ?? deliveryOptions[0]
  const shipping = deliveryPrice(option, subtotal)
  const discount = promo ? Math.round(subtotal * promo.percent) : 0
  const total = subtotal - discount + shipping
  const vat = Math.round(total - total / (1 + VAT_RATE)) // VAT portion already inside the total
  return { subtotal, shipping, discount, vat, total }
}

export const PROMO_CODES = { WELCOME10: { code: 'WELCOME10', percent: 0.1, label: '10% off your order' } }

export const NIGERIAN_STATES = ['Abia', 'Abuja (FCT)', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara']
