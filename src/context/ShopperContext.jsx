import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useAuth } from './AuthContext'
import { useProducts } from './ProductsContext'
import * as store from '../lib/store'

// Wishlist, recently viewed and compare list for the current shopper.
const ShopperContext = createContext(null)

export function ShopperProvider({ children }) {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const { byId } = useProducts()
  const [version, setVersion] = useState(0)
  const prevUser = useRef(userId)

  useEffect(() => {
    const bump = () => setVersion((v) => v + 1)
    window.addEventListener(store.STORE_EVENT, bump)
    window.addEventListener('storage', bump)
    return () => { window.removeEventListener(store.STORE_EVENT, bump); window.removeEventListener('storage', bump) }
  }, [])

  // Keep a guest's saved items when they sign in.
  useEffect(() => {
    if (prevUser.current === null && userId) store.mergeGuestWishlist(userId)
    prevUser.current = userId
  }, [userId])

  const value = useMemo(() => {
    const live = (ids) => ids.map((id) => byId[id]).filter((p) => p && !p.hidden)
    const wishIds = store.getWishlist(userId)
    const compareIds = store.getCompare()
    return {
      wishlist: live(wishIds),
      inWishlist: (id) => wishIds.includes(id),
      toggleWishlist: (id) => store.toggleWishlist(userId, id),
      recent: live(store.getRecent()),
      addRecent: store.addRecent,
      compare: live(compareIds),
      inCompare: (id) => compareIds.includes(id),
      toggleCompare: store.toggleCompare,
      setCompare: store.setCompare,
    }
    // version re-reads storage after a change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, byId, version])

  return <ShopperContext.Provider value={value}>{children}</ShopperContext.Provider>
}

export const useShopper = () => useContext(ShopperContext)
