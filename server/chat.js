// Shared AI shopping assistant logic, used by the Express server (local / Node hosting)
// and by the Netlify Functions in netlify/functions/.
import Anthropic from '@anthropic-ai/sdk'
import { fetchCatalog } from '../src/lib/dummyjson.js'
import { getRate } from './rate.js'

export const MODEL = process.env.CHAT_MODEL || 'claude-opus-5-5'
export const hasCredentials = () =>
  Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN || process.env.ANTHROPIC_PROFILE)

let client
const getClient = () => (client ??= new Anthropic()) // reads ANTHROPIC_API_KEY

const money = (kobo) => `₦${Math.round(kobo / 100).toLocaleString('en-NG')}`
const describe = (products) => products
  .map((p) => `- slug: ${p.slug} | ${p.name} | ${p.category} | ${money(p.priceKobo)}${p.compareAtPriceKobo ? ` (was ${money(p.compareAtPriceKobo)})` : ''} | ${p.rating.stars}★ (${p.rating.count} reviews) | tags: ${p.keywords.join(', ')}`)
  .join('\n')

// Stable system prompt (cached): store policies + the full catalog from the DummyJSON API.
const buildSystem = (catalog) => `You are Nova, the friendly AI shopping assistant for TheShopNest, a Nigerian online electronics and gadgets store.
Help shoppers find phones, laptops and gadgets, compare options, recommend within their naira budget, and answer questions about delivery, payment, warranty and returns.

Rules:
- Only recommend products from the catalog below. Never invent products, prices or stock.
- Always quote prices in naira (₦), e.g. ₦245,000. Shoppers may write budgets like "200k" meaning ₦200,000.
- When you recommend a product, include its tag on its own line exactly like: [[product:SLUG]]. The website turns each tag into a product card with an Add to cart button. Recommend at most 4 products per reply.
- Keep replies short and scannable (2-5 sentences, or a short list). Use plain text with simple "-" bullets; no headings or tables.
- If asked about something unrelated to shopping, gently steer back to how you can help them shop.
- When a shopper asks to compare products, give a short side-by-side summary (price, rating, key differences, who each suits), then add one tag on its own line exactly like: [[compare:SLUG1,SLUG2]] (2 or 3 slugs). The website turns it into a "See full comparison" button.
- You can see the signed-in shopper's recent orders and the products they recently viewed in the shopper context. Use them to answer "where is my order?" (give the status and expected delivery date) and to make personal suggestions. If they are not signed in, ask them to sign in to track orders.
- You can't place, change or cancel orders or see payment details. Point shoppers to the Cart, Checkout or "Your orders" page instead.

Store policies:
- Delivery to all 36 states and the FCT. Standard (about 5 days) ₦3,500, free on orders from ₦150,000; Express (about 2 days) ₦7,500; Next-day (Lagos & Abuja only) ₦10,000.
- Returns: free returns within 7 days of delivery if the item is faulty or unused in its box. All gadgets have a 1-year warranty.
- Prices already include 7.5% VAT.
- Promo: new customers can use WELCOME10 for 10% off.
- Payment: card, bank transfer or USSD online through Paystack (when available), or pay on delivery (cash, bank transfer or POS).
- Shoppers can save items to a wishlist (heart button), compare up to 3 products, and review products they have bought.

Catalog:
${catalog}`

// Fetch the catalog from DummyJSON at most once an hour per server instance.
let cached = { at: 0, system: null, rate: null }
async function getSystem() {
  const { rate } = await getRate()
  if (cached.system && cached.rate === rate && Date.now() - cached.at < 60 * 60 * 1000) return cached.system
  try {
    cached = { at: Date.now(), rate, system: buildSystem(describe(await fetchCatalog(fetch, rate))) }
  } catch (err) {
    console.error('Could not load catalog from DummyJSON', err.message)
    if (!cached.system) throw err
  }
  return cached.system
}

export const health = () => ({ ok: true, ai: hasCredentials(), model: MODEL })

// Returns { status, body } so it can be used from Express or a Netlify Function.
export async function handleChat(payload) {
  if (!hasCredentials()) return { status: 503, body: { error: 'AI is not configured', offline: true } }
  const { messages = [], context = {} } = payload ?? {}
  const history = (Array.isArray(messages) ? messages : [])
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-12)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }))
  while (history.length && history[0].role !== 'user') history.shift()
  if (!history.length || history.at(-1).role !== 'user') return { status: 400, body: { error: 'Send a user message.' } }

  // Per-request shopper context goes after the cached prefix, as a mid-conversation system message.
  const ctx = [
    context.userName ? `Shopper's first name: ${String(context.userName).slice(0, 40)}` : 'Shopper is not signed in.',
    Array.isArray(context.cart) && context.cart.length
      ? `Cart: ${context.cart.slice(0, 20).map((c) => `${Number(c.quantity) || 1}× ${String(c.name).slice(0, 80)}`).join('; ')}`
      : 'Cart is empty.',
    Array.isArray(context.orders) && context.orders.length
      ? `Recent orders:\n${context.orders.slice(0, 5).map((o) => `- ${String(o.id).slice(0, 30)}: ${String(o.status).slice(0, 30)}, placed ${String(o.placedAt).slice(0, 30)}, ${o.status === 'Delivered' ? 'delivered' : 'expected'} ${String(o.eta).slice(0, 40)}, ${String(o.total).slice(0, 20)}, items: ${(Array.isArray(o.items) ? o.items : []).slice(0, 6).map((n) => String(n).slice(0, 60)).join(', ')}`).join('\n')}`
      : context.userName ? 'No orders yet.' : '',
    Array.isArray(context.recentlyViewed) && context.recentlyViewed.length
      ? `Recently viewed: ${context.recentlyViewed.slice(0, 8).map((n) => String(n).slice(0, 80)).join('; ')}`
      : '',
    context.page ? `Currently viewing: ${String(context.page).slice(0, 120)}` : '',
  ].filter(Boolean).join('\n')

  try {
    const SYSTEM = await getSystem()
    const response = await getClient().beta.messages.create({
      model: MODEL,
      max_tokens: 4000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'low' },
      system: [{ type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } }],
      messages: [...history, { role: 'system', content: ctx }],
    })
    if (response.stop_reason === 'refusal') {
      return { status: 200, body: { reply: "Sorry, I can't help with that one. Is there something I can help you shop for?" } }
    }
    const reply = response.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n').trim()
    return { status: 200, body: { reply: reply || 'Sorry, I lost my train of thought. Could you ask that again?' } }
  } catch (err) {
    if (err instanceof Anthropic.AuthenticationError) return { status: 503, body: { error: 'AI credentials are invalid', offline: true } }
    if (err instanceof Anthropic.RateLimitError) return { status: 429, body: { error: 'The assistant is busy. Please try again in a moment.' } }
    if (err instanceof Anthropic.APIError) {
      console.error('Claude API error', err.status, err.message)
      return { status: 502, body: { error: 'The assistant is unavailable right now.', offline: true } }
    }
    console.error(err)
    return { status: 500, body: { error: 'Something went wrong.', offline: true } }
  }
}
