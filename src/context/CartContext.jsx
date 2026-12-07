import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { products } from '../data/products'
import { loadCart, saveCart } from '../lib/db'
import { useAuth } from './AuthContext'

const CartContext = createContext(null)
const byId = Object.fromEntries(products.map((p) => [p.id, p]))

export function CartProvider({ children }) {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const [cart, setCart] = useState(() => loadCart(userId)) // [{ productId, quantity }]
  const prevUser = useRef(userId)

  // When a guest logs in, merge the guest cart into the user's cart.
  useEffect(() => {
    if (prevUser.current === userId) return
    const wasGuest = prevUser.current === null
    prevUser.current = userId
    const next = loadCart(userId)
    if (wasGuest && userId) {
      for (const item of loadCart(null)) {
        const hit = next.find((i) => i.productId === item.productId)
        if (hit) hit.quantity = Math.min(10, hit.quantity + item.quantity)
        else next.push(item)
      }
      saveCart(null, [])
    }
    setCart(next)
  }, [userId])

  useEffect(() => { saveCart(userId, cart) }, [userId, cart])

  const value = useMemo(() => {
    const items = cart.filter((i) => byId[i.productId]).map((i) => ({ ...i, product: byId[i.productId] }))
    return {
      items,
      count: items.reduce((s, i) => s + i.quantity, 0),
      subtotal: items.reduce((s, i) => s + i.quantity * i.product.priceCents, 0),
      add: (productId, quantity = 1) =>
        setCart((c) => {
          const hit = c.find((i) => i.productId === productId)
          if (hit) return c.map((i) => (i.productId === productId ? { ...i, quantity: Math.min(10, i.quantity + quantity) } : i))
          return [...c, { productId, quantity }]
        }),
      update: (productId, quantity) =>
        setCart((c) => c.map((i) => (i.productId === productId ? { ...i, quantity: Math.max(1, Math.min(10, quantity)) } : i))),
      remove: (productId) => setCart((c) => c.filter((i) => i.productId !== productId)),
      clear: () => setCart([]),
    }
  }, [cart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
export const getProduct = (id) => byId[id]
