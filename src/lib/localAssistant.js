// Offline fallback for the shopping assistant, used when the AI server isn't configured or reachable.
// It understands a handful of common intents and does keyword + naira budget product search.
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

function search(text, products) {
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

// Find the products a shopper names in "compare X and Y" / "X vs Y".
function findNamed(text, products) {
  const chunks = text.toLowerCase().replace(/^.*?\b(compare|between)\b/, '').split(/\s+(?:and|vs\.?|versus|or|with)\s+|,/).map((c) => c.trim()).filter(Boolean)
  const picks = []
  for (const chunk of chunks) {
    const words = chunk.split(/[^a-z0-9]+/).filter((w) => w.length > 1 && !['the', 'two', 'compare', 'between'].includes(w))
    if (!words.length) continue
    const best = products
      .map((p) => ({ p, hits: words.filter((w) => p.name.toLowerCase().includes(w)).length }))
      .filter((x) => x.hits === words.length || x.hits >= 2)
      .sort((a, b) => b.hits - a.hits || b.p.rating.stars - a.p.rating.stars)[0]
    if (best && !picks.includes(best.p)) picks.push(best.p)
  }
  return picks.slice(0, 3)
}

function compareReply(text, products, recent) {
  let picks = findNamed(text, products)
  if (picks.length < 2) {
    // "compare two iphones" -> top rated matches for the words given
    const found = search(text.replace(/compare|two|three/gi, ''), products)
    picks = [...picks, ...found.filter((p) => !picks.includes(p))].slice(0, 2)
  }
  if (picks.length < 2 && recent.length >= 2) picks = recent.slice(0, 2)
  if (picks.length < 2) return 'Tell me which two or three products to compare, like "compare iPhone 13 Pro and Samsung Galaxy S10".'
  const cheapest = [...picks].sort((a, b) => a.priceKobo - b.priceKobo)[0]
  const best = [...picks].sort((a, b) => b.rating.stars - a.rating.stars)[0]
  const lines = picks.map((p) => `- ${p.name}: ${formatMoney(p.priceKobo)}, ${p.rating.stars}★, ${p.stock > 0 ? `${p.stock} in stock` : 'sold out'}`)
  return `Here's how they compare:\n${lines.join('\n')}\n${cheapest === best ? `${best.name} is both the cheapest and the best rated, so it's the easy pick.` : `${cheapest.name} is the cheapest, while ${best.name} is the best rated.`}\n[[compare:${picks.map((p) => p.slug).join(',')}]]`
}

function orderReply(t, orders, signedIn) {
  if (!signedIn) return 'Sign in and I can tell you exactly where your order is. You can also see every order on the "Your orders" page.'
  if (!orders.length) return "You haven't placed any orders yet. When you do, ask me and I'll track it for you."
  const id = t.match(/sn-[a-z0-9]+/i)?.[0]?.toUpperCase()
  const o = (id && orders.find((x) => x.id === id)) || orders[0]
  const items = o.items.length > 2 ? `${o.items.slice(0, 2).join(', ')} and ${o.items.length - 2} more` : o.items.join(' and ')
  const when = o.status === 'Delivered' ? 'It has been delivered.' : o.status === 'Cancelled' ? 'This order was cancelled.' : `It should arrive by ${o.eta}.`
  return `Your order ${o.id} (${items}, ${o.total}) is ${o.status.toLowerCase()}. ${when}${orders.length > 1 ? ` You have ${orders.length} orders in total on the "Your orders" page.` : ''}`
}

export function localReply(text, { cart = [], userName, products = [], orders = [], recent = [], signedIn = !!userName } = {}) {
  const t = text.toLowerCase()
  if (/\bcompare\b|\bvs\.?\b|\bversus\b|difference between/.test(t)) return compareReply(text, products, recent)
  if (/(recently|last).*(view|look|saw|seen)|what (did|have) i (look|view)/.test(t)) {
    if (!recent.length) return "You haven't looked at any products yet. Want some suggestions?"
    return `Here's what you looked at recently:\n${recent.slice(0, 4).map(tag).join('\n')}`
  }
  if (/^(hi|hello|hey|yo|good (morning|afternoon|evening))\b/.test(t))
    return `Hi${userName ? ` ${userName}` : ''}! I'm Nova, your gadget assistant. Tell me what you need and your budget (like "phone under 250k") and I'll find options.`
  if (/deliver|ship|abuja|lagos|port harcourt|kano|ibadan|enugu/.test(t) && !/under|budget|below/.test(t))
    return 'We deliver to all 36 states and the FCT:\n- Standard (about 5 days): ₦3,500, FREE on orders from ₦150,000\n- Express (about 2 days): ₦7,500\n- Next-day (Lagos & Abuja only): ₦10,000'
  if (/\bpay|transfer|\bpos\b|cash|card|ussd/.test(t)) return 'At checkout you can pay online by card, bank transfer or USSD, or choose pay on delivery and pay the rider by cash, transfer or POS.'
  if (/return|refund|exchange|warranty|guarantee/.test(t)) return 'All gadgets come with a 1-year warranty, and you can return any faulty or unused item within 7 days of delivery for free.'
  if (/promo|coupon|code/.test(t)) return 'New customers get 10% off with the code WELCOME10 at checkout.'
  if (/order|track|where.*(package|item|parcel)|sn-[a-z0-9]+/.test(t) && !/new|place|how (do|can) i/.test(t)) return orderReply(t, orders, signedIn)
  if (/cart/.test(t) && /(what|my|in)/.test(t)) {
    if (!cart.length) return 'Your cart is empty right now. Want some suggestions?'
    const total = cart.reduce((s, c) => s + c.priceKobo * c.quantity, 0)
    return `You have ${cart.length} ${cart.length === 1 ? 'item' : 'items'} in your cart (${formatMoney(total)}):\n${cart.map((c) => `- ${c.quantity}× ${c.name}`).join('\n')}`
  }
  if (/deal|sale|cheap|discount/.test(t)) {
    const deals = products.filter((p) => p.compareAtPriceKobo).slice(0, 4)
    return `Here are some of today's best deals:\n${deals.map(tag).join('\n')}`
  }
  if (/wishlist|save for later|saved items/.test(t)) return 'Tap the heart on any product to save it to your wishlist. You can find everything you saved under the heart icon at the top of the page.'
  if (/review/.test(t)) return 'Every product page shows customer reviews. Once you have bought something, you can rate it and leave your own review there.'
  const found = search(text, products)
  if (found.length) return `Here ${found.length === 1 ? 'is a pick' : 'are some picks'} you might like:\n${found.map(tag).join('\n')}`
  if (recent.length && /(suggest|recommend|similar|like)/.test(t)) {
    const similar = products.filter((p) => p.category === recent[0].category && !recent.includes(p)).sort((a, b) => b.rating.stars - a.rating.stars).slice(0, 3)
    if (similar.length) return `Based on what you've been looking at, you might like:\n${similar.map(tag).join('\n')}`
  }
  return "I couldn't find a match for that. Try describing the gadget and budget (like \"laptop under 900k\" or \"earbuds for the gym\"), or browse by category from the menu."
}
