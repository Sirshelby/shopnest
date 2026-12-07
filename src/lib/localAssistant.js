// Offline fallback for the shopping assistant, used when the AI server isn't configured or reachable.
// It understands a handful of common intents and does keyword + budget product search.
import { products } from '../data/products'

const money = (c) => `$${(c / 100).toFixed(2)}`
const tag = (p) => `[[product:${p.slug}]]`

const synonyms = {
  shoe: ['shoes', 'footwear', 'sneakers', 'flats', 'heels'],
  sneaker: ['shoes', 'sneakers', 'running shoes'],
  kitchen: ['kitchen', 'cookware', 'appliances'],
  cook: ['cookware', 'cooking set', 'kitchen'],
  coffee: ['espresso makers'],
  gift: [],
  jewelry: ['jewelry', 'earrings'],
  women: ['womens'],
  men: ['mens'],
  bath: ['bathroom', 'towels', 'bathmat'],
  bedroom: ['bedroom', 'curtains', 'sheets'],
  summer: ['summer', 'shades', 'sunglasses', 'straw hats', 'shorts'],
  winter: ['winter hats', 'sweaters', 'hoodies', 'beanies'],
  sport: ['sports', 'basketballs', 'running shoes', 'socks'],
}

function search(text) {
  const t = text.toLowerCase()
  const budget = t.match(/(?:under|below|less than|max|<)\s*\$?(\d+)/)
  const maxCents = budget ? Number(budget[1]) * 100 : Infinity
  const words = t.split(/[^a-z]+/).filter((w) => w.length > 2)
  const terms = new Set(words)
  for (const w of words) for (const [k, v] of Object.entries(synonyms)) if (w.startsWith(k)) v.forEach((x) => terms.add(x))

  const scored = products
    .filter((p) => p.priceCents <= maxCents)
    .map((p) => {
      const hay = `${p.name} ${p.category} ${p.keywords.join(' ')}`.toLowerCase()
      let score = 0
      for (const term of terms) if (hay.includes(term)) score += term.length > 4 ? 2 : 1
      return { p, score: score + p.rating.stars / 10 }
    })
    .filter((x) => x.score >= 1)
    .sort((a, b) => b.score - a.score)
  const wantsGift = /gift|present|birthday/.test(t)
  if (!scored.length && (wantsGift || budget)) {
    return products.filter((p) => p.priceCents <= maxCents).sort((a, b) => b.rating.stars - a.rating.stars || b.rating.count - a.rating.count).slice(0, 4)
  }
  return scored.slice(0, 4).map((x) => x.p)
}

export function localReply(text, { cart = [], userName } = {}) {
  const t = text.toLowerCase()
  if (/^(hi|hello|hey|yo|good (morning|afternoon|evening))\b/.test(t))
    return `Hi${userName ? ` ${userName}` : ''}! I'm Nova, your shopping assistant. Tell me what you're looking for, a budget, or who you're shopping for, and I'll find some options.`
  if (/ship|deliver/.test(t))
    return 'Shipping options:\n- Standard (7 days): FREE\n- Express (3 days): $4.99\n- Next day: $9.99\nYou can pick your speed at checkout.'
  if (/return|refund|exchange/.test(t)) return 'Returns are free within 30 days of delivery. Just reach out from the "Your orders" page and we\'ll take care of it.'
  if (/promo|coupon|discount|code/.test(t)) return 'New customers get 10% off with the code WELCOME10 at checkout.'
  if (/order|track|where.*(package|stuff)/.test(t) && !/new/.test(t))
    return userName ? 'You can see every order and its delivery progress on the "Your orders" page (top right of the header).' : 'Sign in, then open "Your orders" to see every order and its delivery progress.'
  if (/cart/.test(t) && /(what|my|in)/.test(t)) {
    if (!cart.length) return 'Your cart is empty right now. Want some suggestions?'
    const total = cart.reduce((s, c) => s + c.priceCents * c.quantity, 0)
    return `You have ${cart.length} ${cart.length === 1 ? 'item' : 'items'} in your cart (${money(total)} before tax):\n${cart.map((c) => `- ${c.quantity}× ${c.name}`).join('\n')}`
  }
  if (/deal|sale|cheap/.test(t)) {
    const deals = products.filter((p) => p.compareAtPriceCents).slice(0, 4)
    return `Here are some of today's best deals:\n${deals.map(tag).join('\n')}`
  }
  const found = search(text)
  if (found.length) return `Here ${found.length === 1 ? 'is a pick' : 'are some picks'} you might like:\n${found.map(tag).join('\n')}`
  return "I couldn't find a match for that. Try describing the item (like \"running shoes\" or \"kitchen gift under $40\"), or browse by category from the menu."
}
