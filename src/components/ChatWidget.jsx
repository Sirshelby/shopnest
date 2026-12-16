import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MessageCircle, X, Send, Sparkles, Plus, RotateCcw, Scale } from 'lucide-react'
import { useShopper } from '../context/ShopperContext'
import { getOrders } from '../lib/db'
import { formatDate, formatMoney, orderStatus } from '../lib/format'
import { useProducts } from '../context/ProductsContext'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { localReply } from '../lib/localAssistant'

const STORAGE_KEY = 'sn_chat'
const greeting = { role: 'assistant', content: "Hi! I'm Nova, your TheShopNest shopping assistant. What can I help you find today?" }
const suggestions = ['Phones under ₦250,000', 'Compare two iPhones', 'Where is my order?', 'Best laptop for a student', 'Do you deliver to Abuja?']

function MiniProduct({ product }) {
  const { add } = useCart()
  const toast = useToast()
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-2">
      <Link to={`/product/${product.slug}`} className="grid size-14 shrink-0 place-items-center rounded-lg bg-slate-50 p-1"><img src={product.image} alt="" className="max-h-full object-contain" /></Link>
      <div className="min-w-0 flex-1">
        <Link to={`/product/${product.slug}`} className="line-clamp-2 text-xs font-medium text-slate-800 hover:text-brand-600">{product.name}</Link>
        <p className="text-xs font-bold text-slate-900">{formatMoney(product.priceKobo)} <span className="font-normal text-amber-500">★ {product.rating.stars}</span></p>
      </div>
      <button onClick={() => { add(product.id); toast(`Added "${product.name}" to cart`) }} className="grid size-8 shrink-0 place-items-center rounded-full bg-accent-500 text-white hover:bg-accent-600" aria-label={`Add ${product.name} to cart`}><Plus className="size-4" /></button>
    </div>
  )
}

// Render assistant text, turning [[product:slug]] tags into product cards
// and [[compare:a,b]] into a link to the comparison page.
function MessageBody({ content }) {
  const { bySlug } = useProducts()
  const parts = content.split(/(\[\[(?:product|compare):[a-z0-9,\s-]+\]\])/g)
  const text = []
  const cards = []
  let compare = null
  for (const part of parts) {
    const m = part.match(/^\[\[product:([a-z0-9-]+)\]\]$/)
    const c = part.match(/^\[\[compare:([a-z0-9,\s-]+)\]\]$/)
    if (m) { if (bySlug[m[1]] && !cards.includes(bySlug[m[1]])) cards.push(bySlug[m[1]]) }
    else if (c) { const slugs = c[1].split(',').map((s) => s.trim()).filter((s) => bySlug[s]); if (slugs.length > 1) compare = slugs.slice(0, 3) }
    else text.push(part)
  }
  const clean = text.join('').replace(/\*\*(.+?)\*\*/g, '$1').replace(/\n{3,}/g, '\n\n').trim()
  return (
    <>
      {clean && <p className="whitespace-pre-line">{clean}</p>}
      {cards.length > 0 && <div className="mt-2 space-y-2">{cards.map((p) => <MiniProduct key={p.id} product={p} />)}</div>}
      {compare && <Link to={`/compare?items=${compare.join(',')}`} className="btn-dark mt-2 w-full py-2 text-xs"><Scale className="size-4" /> See full comparison</Link>}
    </>
  )
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem(STORAGE_KEY)) ?? [greeting] } catch { return [greeting] }
  })
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [offline, setOffline] = useState(false)
  const { items } = useCart()
  const { products } = useProducts()
  const { user } = useAuth()
  const { recent } = useShopper()
  const { pathname } = useLocation()
  const listRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30))) }, [messages])
  useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' }) }, [messages, loading, open])
  useEffect(() => { if (open) inputRef.current?.focus() }, [open])
  // Check once whether the AI server is configured; otherwise use the built-in offline assistant.
  useEffect(() => {
    fetch('/api/health').then((r) => r.json()).then((d) => setOffline(!d.ai)).catch(() => setOffline(true))
  }, [])

  const send = async (text) => {
    text = text.trim()
    if (!text || loading) return
    const next = [...messages, { role: 'user', content: text }]
    setMessages(next)
    setInput('')
    setLoading(true)
    const firstName = user?.name.split(' ')[0]
    const cart = items.map((i) => ({ name: i.product.name, quantity: i.quantity, priceKobo: i.product.priceKobo }))
    const orders = user ? getOrders(user.id).slice(0, 5).map((o) => ({ id: o.id, status: orderStatus(o).label, placedAt: formatDate(o.placedAt), eta: formatDate(o.delivery.estimatedDate, { weekday: 'long', day: 'numeric', month: 'long' }), total: formatMoney(o.totals.total), items: o.items.map((i) => i.name) })) : []
    const recentlyViewed = recent.slice(0, 8).map((p) => p.name)
    let reply
    if (!offline) {
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: next.filter((m) => m !== greeting), context: { userName: firstName, cart, orders, recentlyViewed, page: pathname } }),
        })
        const data = await res.json().catch(() => ({}))
        if (res.ok) reply = data.reply
        else if (data.offline || res.status === 404) setOffline(true)
        else reply = data.error ?? 'Sorry, something went wrong. Please try again.'
      } catch {
        setOffline(true)
      }
    }
    if (!reply) {
      await new Promise((r) => setTimeout(r, 400))
      reply = localReply(text, { cart, userName: firstName, products, orders, recent, signedIn: !!user })
    }
    setMessages((m) => [...m, { role: 'assistant', content: reply }])
    setLoading(false)
  }

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        className={`fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-brand-900 p-3.5 sm:bottom-5 sm:right-5 sm:py-3 sm:pl-4 sm:pr-5 text-sm font-semibold text-white shadow-2xl ring-4 ring-white transition hover:bg-brand-800 ${open ? 'max-sm:hidden' : ''}`}
        aria-label={open ? 'Close shopping assistant' : 'Open shopping assistant'}
      >
        {open ? <X className="size-5" /> : <Sparkles className="size-5 text-accent-400" />}
        <span className="max-sm:sr-only">{open ? 'Close' : 'Ask Nova'}</span>
      </button>

      {open && (
        <div className="animate-fade-up fixed inset-0 z-50 flex flex-col overflow-hidden bg-white shadow-2xl sm:inset-auto sm:bottom-24 sm:right-5 sm:h-[600px] sm:max-h-[calc(100vh-8rem)] sm:w-[390px] sm:rounded-2xl sm:ring-1 sm:ring-slate-200" role="dialog" aria-label="Shopping assistant">
          <div className="flex items-center gap-3 bg-brand-900 bg-gradient-to-r from-brand-900 to-brand-700 px-4 py-3 text-white">
            <span className="grid size-10 place-items-center rounded-full bg-accent-500"><MessageCircle className="size-5" /></span>
            <div className="flex-1">
              <p className="font-semibold">Nova · AI shopping assistant</p>
              <p className="flex items-center gap-1.5 text-xs text-brand-100"><span className={`size-2 rounded-full ${offline ? 'bg-amber-400' : 'bg-emerald-400'}`} />{offline ? 'Basic mode (AI server offline)' : 'Online · usually replies instantly'}</p>
            </div>
            <button onClick={() => setMessages([greeting])} className="rounded-full p-2 text-brand-100 hover:bg-white/10 hover:text-white" aria-label="Start a new chat" title="New chat"><RotateCcw className="size-4" /></button>
            <button onClick={() => setOpen(false)} className="rounded-full p-2 text-brand-100 hover:bg-white/10 hover:text-white" aria-label="Close"><X className="size-5" /></button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-canvas p-4 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 ${m.role === 'user' ? 'rounded-br-md bg-brand-700 text-white' : 'rounded-bl-md bg-white text-slate-700 shadow-sm ring-1 ring-slate-200/70'}`}>
                  {m.role === 'user' ? <p className="whitespace-pre-line">{m.content}</p> : <MessageBody content={m.content} />}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex"><div className="flex gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm ring-1 ring-slate-200/70">
                {[0, 150, 300].map((d) => <span key={d} className="size-2 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: `${d}ms` }} />)}
              </div></div>
            )}
            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-2 pt-2">
                {suggestions.map((s) => <button key={s} onClick={() => send(s)} className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-brand-700 ring-1 ring-brand-200 hover:bg-brand-50">{s}</button>)}
              </div>
            )}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); send(input) }} className="flex items-center gap-2 border-t border-slate-200 bg-white p-3">
            <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about gadgets, delivery, payment…" maxLength={500} className="input rounded-full" aria-label="Message" />
            <button disabled={!input.trim() || loading} className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-500 text-white hover:bg-accent-600 disabled:opacity-40" aria-label="Send"><Send className="size-4" /></button>
          </form>
        </div>
      )}
    </>
  )
}
