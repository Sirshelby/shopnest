// Offline fallback for the shopping assistant, used when the AI server isn't configured or reachable.
// It understands a handful of common intents and does keyword + naira budget product search.
import { products } from '../data/products'
import { formatMoney } from './format'

const tag = (p) => `[[product:${p.slug}]]`

const synonyms = {
  phone: ['phone', 'smartphone'],
  android: ['phone', 'android'],
  iphone: ['phone', 'smartphone'],
  tab: ['tablet'],
  ipad: ['tablet'],
  laptop: ['laptop', 'computer'],
  computer: ['laptop', 'computer', 'monitor'],
  pc: ['laptop', 'computer'],
  school: ['laptop', 'student', 'tablet'],
  student: ['laptop', 'student', 'budget'],
  earphone: ['earbuds', 'earphones'],
  airpod: ['earbuds'],
  headset: ['headphones', 'vr'],
  music: ['headphones', 'earbuds', 'speaker'],
  sound: ['speaker', 'soundbar', 'headphones'],
  watch: ['smartwatch', 'watch'],
  fitness: ['fitness', 'tracker', 'smartwatch'],
  game: ['gaming', 'console', 'controller'],
  ps5: ['console', 'playstation'],
  playstation: ['console', 'playstation'],
  tv: ['tv', 'television'],
  television: ['tv'],
  wifi: ['router', 'wifi'],
  internet: ['router', 'wifi'],
  nepa: ['power bank', 'nepa'],
  outage: ['power bank', 'nepa'],
  power: ['power bank', 'charger'],
  charg: ['charger', 'power bank', 'cable'],
  battery: ['power bank'],
  camera: ['camera'],
  video: ['camera', 'webcam', 'ring light'],
  content: ['ring light', 'camera', 'webcam', 'tiktok'],
  tiktok: ['ring light', 'tiktok'],
  storage: ['ssd', 'flash drive', 'storage'],
}

// "under 250k", "below ₦1.2m", "budget of 80,000" -> amount in kobo
function parseBudget(t) {
  const m = t.match(/(?:under|below|less than|max|within|<|budget(?: of| is)?)\s*(?:₦|ngn|n)?\s*([\d,.]+)\s*(k|m|million|thousand)?/)
  if (!m) return Infinity
  let n = parseFloat(m[1].replace(/,/g, ''))
  const unit = m[2]
  if (unit === 'k' || unit === 'thousand') n *= 1_000
  if (unit === 'm' || unit === 'million') n *= 1_000_000
  return n * 100
}

function search(text) {
  const t = text.toLowerCase()
  const maxKobo = parseBudget(t)
  const words = t.split(/[^a-z0-9]+/).filter((w) => w.length > 1)
  const terms = new Set(words.filter((w) => w.length > 2).map((w) => (w.length > 3 ? w.replace(/s$/, '') : w)))
  for (const w of words) for (const [k, v] of Object.entries(synonyms)) if (w.startsWith(k)) v.forEach((x) => terms.add(x))

  const scored = products
    .filter((p) => p.priceKobo <= maxKobo)
    .map((p) => {
      const hay = `${p.name} ${p.category} ${p.keywords.join(' ')}`.toLowerCase()
      let score = 0
      // match at word starts so "phone" doesn't match "headphones"
      for (const term of terms) if (new RegExp(`\\b${term.replace(/[^a-z0-9 ]/g, '')}`).test(hay)) score += term.length > 4 ? 2 : 1
      return { p, score: score + p.rating.stars / 10 }
    })
    .filter((x) => x.score >= 1)
    .sort((a, b) => b.score - a.score)
  if (!scored.length && (/gift|present|birthday/.test(t) || maxKobo < Infinity)) {
    return products
      .filter((p) => p.priceKobo <= maxKobo)
      .sort((a, b) => b.rating.stars - a.rating.stars || b.rating.count - a.rating.count)
      .slice(0, 4)
  }
  return scored.slice(0, 4).map((x) => x.p)
}

export function localReply(text, { cart = [], userName } = {}) {
  const t = text.toLowerCase()
  if (/^(hi|hello|hey|yo|good (morning|afternoon|evening))\b/.test(t))
    return `Hi${userName ? ` ${userName}` : ''}! I'm Nova, your gadget assistant. Tell me what you need and your budget (like "phone under 250k") and I'll find options.`
  if (/deliver|ship|abuja|lagos|port harcourt|kano|ibadan|enugu/.test(t) && !/under|budget|below/.test(t))
    return 'We deliver to all 36 states and the FCT:\n- Standard (about 5 days): ₦3,500, FREE on orders from ₦150,000\n- Express (about 2 days): ₦7,500\n- Next-day (Lagos & Abuja only): ₦10,000'
  if (/\bpay|transfer|\bpos\b|cash|card/.test(t)) return 'You can pay by card (Verve, Mastercard, Visa) at checkout, or choose pay on delivery and pay the rider by cash, transfer or POS.'
  if (/return|refund|exchange|warranty|guarantee/.test(t)) return 'All gadgets come with a 1-year warranty, and you can return any faulty or unused item within 7 days of delivery for free.'
  if (/promo|coupon|code/.test(t)) return 'New customers get 10% off with the code WELCOME10 at checkout.'
  if (/order|track|where.*(package|item)/.test(t) && !/new/.test(t))
    return userName ? 'You can see every order and its delivery progress on the "Your orders" page (top right of the header).' : 'Sign in, then open "Your orders" to see every order and its delivery progress.'
  if (/cart/.test(t) && /(what|my|in)/.test(t)) {
    if (!cart.length) return 'Your cart is empty right now. Want some suggestions?'
    const total = cart.reduce((s, c) => s + c.priceKobo * c.quantity, 0)
    return `You have ${cart.length} ${cart.length === 1 ? 'item' : 'items'} in your cart (${formatMoney(total)}):\n${cart.map((c) => `- ${c.quantity}× ${c.name}`).join('\n')}`
  }
  if (/deal|sale|cheap|discount/.test(t)) {
    const deals = products.filter((p) => p.compareAtPriceKobo).slice(0, 4)
    return `Here are some of today's best deals:\n${deals.map(tag).join('\n')}`
  }
  const found = search(text)
  if (found.length) return `Here ${found.length === 1 ? 'is a pick' : 'are some picks'} you might like:\n${found.map(tag).join('\n')}`
  return "I couldn't find a match for that. Try describing the gadget and budget (like \"laptop under 900k\" or \"earbuds for the gym\"), or browse by category from the menu."
}
