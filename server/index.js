// ShopNest API server: hosts the AI shopping assistant endpoint and serves the built site.
import 'dotenv/config'
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import Anthropic from '@anthropic-ai/sdk'
import { products } from '../src/data/products.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const app = express()
app.use(express.json({ limit: '100kb' }))

const MODEL = process.env.CHAT_MODEL || 'claude-opus-5-5'
const client = new Anthropic() // reads ANTHROPIC_API_KEY (or an `ant auth login` profile)
const hasCredentials = Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN || process.env.ANTHROPIC_PROFILE)

const money = (c) => `$${(c / 100).toFixed(2)}`
const catalog = products
  .map((p) => `- slug: ${p.slug} | ${p.name} | ${p.category} | ${money(p.priceCents)}${p.compareAtPriceCents ? ` (was ${money(p.compareAtPriceCents)})` : ''} | ${p.rating.stars}★ (${p.rating.count} reviews) | tags: ${p.keywords.join(', ')}`)
  .join('\n')

// Stable system prompt (cached): store policies + the full catalog.
const SYSTEM = `You are Nova, the friendly AI shopping assistant for ShopNest, an online store.
Help shoppers find products, compare options, answer questions about shipping, returns and orders, and make gift suggestions.

Rules:
- Only recommend products from the catalog below. Never invent products, prices or stock.
- When you recommend a product, include its tag on its own line exactly like: [[product:SLUG]]. The website turns each tag into a product card with an Add to cart button. Recommend at most 4 products per reply.
- Keep replies short and scannable (2-5 sentences, or a short list). Use plain text with simple "-" bullets; no headings or tables.
- If asked about something unrelated to shopping, gently steer back to how you can help them shop.
- You can't place orders, change orders or see payment details. Point shoppers to the Cart, Checkout or "Your orders" page instead.

Store policies:
- Shipping: Standard (7 days) is free; Express (3 days) $4.99; Next day $9.99.
- Returns: free returns within 30 days of delivery.
- Tax: 10% estimated tax at checkout.
- Promo: new customers can use WELCOME10 for 10% off.
- Payment: major credit and debit cards.

Catalog:
${catalog}`

app.get('/api/health', (_req, res) => res.json({ ok: true, ai: hasCredentials, model: MODEL }))

app.post('/api/chat', async (req, res) => {
  if (!hasCredentials) return res.status(503).json({ error: 'AI is not configured', offline: true })
  const { messages = [], context = {} } = req.body ?? {}
  const history = (Array.isArray(messages) ? messages : [])
    .filter((m) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-12)
    .map((m) => ({ role: m.role, content: m.content.slice(0, 2000) }))
  while (history.length && history[0].role !== 'user') history.shift()
  if (!history.length || history.at(-1).role !== 'user') return res.status(400).json({ error: 'Send a user message.' })

  // Per-request shopper context goes after the cached prefix, as a mid-conversation system message.
  const ctx = [
    context.userName ? `Shopper's first name: ${String(context.userName).slice(0, 40)}` : 'Shopper is not signed in.',
    Array.isArray(context.cart) && context.cart.length
      ? `Cart: ${context.cart.slice(0, 20).map((c) => `${Number(c.quantity) || 1}× ${String(c.name).slice(0, 80)}`).join('; ')}`
      : 'Cart is empty.',
    context.page ? `Currently viewing: ${String(context.page).slice(0, 120)}` : '',
  ].filter(Boolean).join('\n')

  try {
    const response = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 4000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'low' },
      system: [{ type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } }],
      messages: [...history, { role: 'system', content: ctx }],
    })
    if (response.stop_reason === 'refusal') {
      return res.json({ reply: "Sorry, I can't help with that one. Is there something I can help you shop for?" })
    }
    const reply = response.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n').trim()
    res.json({ reply: reply || 'Sorry, I lost my train of thought. Could you ask that again?' })
  } catch (err) {
    if (err instanceof Anthropic.AuthenticationError) return res.status(503).json({ error: 'AI credentials are invalid', offline: true })
    if (err instanceof Anthropic.RateLimitError) return res.status(429).json({ error: 'The assistant is busy. Please try again in a moment.' })
    if (err instanceof Anthropic.APIError) {
      console.error('Claude API error', err.status, err.message)
      return res.status(502).json({ error: 'The assistant is unavailable right now.', offline: true })
    }
    console.error(err)
    res.status(500).json({ error: 'Something went wrong.', offline: true })
  }
})

// Serve the production build
const dist = path.join(here, '..', 'dist')
app.use(express.static(dist))
app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')))

const port = process.env.PORT || 3001
app.listen(port, () =>
  console.log(`ShopNest server on http://localhost:${port} (AI ${hasCredentials ? `on, ${MODEL}` : 'off: set ANTHROPIC_API_KEY to enable'})`),
)
