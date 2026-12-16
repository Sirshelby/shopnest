// Shopper and store-admin data kept in localStorage: wishlist, reviews, recently viewed,
// compare list, admin product edits and order status updates.
// Like db.js, these are small functions so they can be swapped for API calls later.

const read = (k, fallback) => {
  try { return JSON.parse(localStorage.getItem(k)) ?? fallback } catch { return fallback }
}
// Every write fires an event so React contexts can refresh.
export const STORE_EVENT = 'sn:store'
const write = (k, v) => {
  localStorage.setItem(k, JSON.stringify(v))
  window.dispatchEvent(new CustomEvent(STORE_EVENT, { detail: k }))
}

// Wishlist (per user, or guest)
const wishKey = (userId) => `sn_wishlist_${userId ?? 'guest'}`
export const getWishlist = (userId) => read(wishKey(userId), [])
export function toggleWishlist(userId, productId) {
  const list = getWishlist(userId)
  const next = list.includes(productId) ? list.filter((id) => id !== productId) : [productId, ...list]
  write(wishKey(userId), next)
  return next.includes(productId)
}
export function mergeGuestWishlist(userId) {
  const guest = getWishlist(null)
  if (!userId || !guest.length) return
  write(wishKey(userId), [...new Set([...guest, ...getWishlist(userId)])])
  write(wishKey(null), [])
}

// Recently viewed (product ids, newest first)
const RECENT = 'sn_recent'
export const getRecent = () => read(RECENT, [])
export function addRecent(productId) {
  const list = getRecent().filter((id) => id !== productId)
  write(RECENT, [productId, ...list].slice(0, 12))
}

// Compare list (up to 3 products)
const COMPARE = 'sn_compare'
export const MAX_COMPARE = 3
export const getCompare = () => read(COMPARE, [])
export function toggleCompare(productId) {
  const list = getCompare()
  if (list.includes(productId)) { write(COMPARE, list.filter((id) => id !== productId)); return false }
  write(COMPARE, [...list, productId].slice(-MAX_COMPARE))
  return true
}
export const setCompare = (ids) => write(COMPARE, ids.slice(0, MAX_COMPARE))

// Customer reviews, by product id
const REVIEWS = 'sn_reviews'
export const getAllReviews = () => read(REVIEWS, {})
export function addReview(productId, { userId, name, rating, comment }) {
  const all = getAllReviews()
  const list = (all[productId] ?? []).filter((r) => r.userId !== userId) // one review per shopper
  all[productId] = [{ userId, name, rating, comment, date: new Date().toISOString(), verified: true }, ...list]
  write(REVIEWS, all)
}

// Admin: product edits on top of the DummyJSON catalogue
const OVERRIDES = 'sn_product_overrides'
const CUSTOM = 'sn_custom_products'
export const getOverrides = () => read(OVERRIDES, {})
export function setOverride(productId, patch) {
  const all = getOverrides()
  all[productId] = { ...all[productId], ...patch }
  write(OVERRIDES, all)
}
export function clearOverride(productId) {
  const all = getOverrides()
  delete all[productId]
  write(OVERRIDES, all)
}
export const getCustomProducts = () => read(CUSTOM, [])
export function saveCustomProduct(product) {
  const list = getCustomProducts().filter((p) => p.id !== product.id)
  write(CUSTOM, [product, ...list])
}
export const deleteCustomProduct = (id) => write(CUSTOM, getCustomProducts().filter((p) => p.id !== id))

// Admin: every order saved in this browser, across accounts
export function getAllOrders() {
  const users = read('sn_users', [])
  const out = []
  for (const u of users) for (const o of read(`sn_orders_${u.id}`, [])) out.push({ ...o, userId: u.id, customer: { name: u.name, email: u.email } })
  return out.sort((a, b) => b.placedAt.localeCompare(a.placedAt))
}
export function setOrderStatus(userId, orderId, status) {
  const key = `sn_orders_${userId}`
  const orders = read(key, []).map((o) => (o.id === orderId ? { ...o, status, statusSetAt: new Date().toISOString(), statusByStaff: true } : o))
  write(key, orders)
}
