// A tiny client-side "backend" persisted in localStorage.
// Swap these functions for real API calls (e.g. Express + a database, Supabase, Firebase)
// without changing the UI: every function is async and throws Error(message) on failure.

const KEYS = { users: 'sn_users', session: 'sn_session', resets: 'sn_resets' }
const read = (k, fallback) => {
  try { return JSON.parse(localStorage.getItem(k)) ?? fallback } catch { return fallback }
}
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v))
const delay = (ms = 350) => new Promise((r) => setTimeout(r, ms))

async function hash(password, salt) {
  const data = new TextEncoder().encode(`${salt}:${password}`)
  const buf = await crypto.subtle.digest('SHA-256', data)
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}
const uid = () => crypto.randomUUID()
const publicUser = ({ passwordHash, salt, ...u }) => u

// Store staff account for the admin dashboard. Change the password after first sign-in
// with "Forgot password". With a real backend this would be a role in the database.
export const ADMIN_EMAIL = 'admin@theshopnest.ng'
const ADMIN_START_PASSWORD = 'ShopNest2026'
export const isAdmin = (user) => user?.role === 'admin'
export async function ensureAdmin() {
  const users = read(KEYS.users, [])
  if (users.some((u) => u.email === ADMIN_EMAIL)) return
  const salt = uid()
  users.push({ id: uid(), name: 'Store Admin', email: ADMIN_EMAIL, role: 'admin', salt, passwordHash: await hash(ADMIN_START_PASSWORD, salt), createdAt: new Date().toISOString() })
  write(KEYS.users, users)
}

export function validatePassword(pw) {
  if (pw.length < 8) return 'Password must be at least 8 characters.'
  if (!/[A-Za-z]/.test(pw) || !/\d/.test(pw)) return 'Use at least one letter and one number.'
  return null
}

export async function signUp({ name, email, password }) {
  await delay()
  email = email.trim().toLowerCase()
  const users = read(KEYS.users, [])
  if (users.some((u) => u.email === email)) throw new Error('An account with this email already exists.')
  const err = validatePassword(password)
  if (err) throw new Error(err)
  const salt = uid()
  const user = { id: uid(), name: name.trim(), email, salt, passwordHash: await hash(password, salt), createdAt: new Date().toISOString() }
  write(KEYS.users, [...users, user])
  write(KEYS.session, user.id)
  return publicUser(user)
}

export async function logIn({ email, password }) {
  await delay()
  email = email.trim().toLowerCase()
  const user = read(KEYS.users, []).find((u) => u.email === email)
  if (!user || (await hash(password, user.salt)) !== user.passwordHash) throw new Error('Incorrect email or password.')
  write(KEYS.session, user.id)
  return publicUser(user)
}

export function logOut() { localStorage.removeItem(KEYS.session) }

export function currentUser() {
  const id = read(KEYS.session, null)
  const user = id && read(KEYS.users, []).find((u) => u.id === id)
  return user ? publicUser(user) : null
}

// Forgot password: in production you'd email this code. Here it's returned so the demo can show it.
export async function requestPasswordReset(email) {
  await delay()
  email = email.trim().toLowerCase()
  const exists = read(KEYS.users, []).some((u) => u.email === email)
  if (!exists) return { sent: true, demoCode: null } // don't reveal whether an account exists
  const code = String(Math.floor(100000 + Math.random() * 900000))
  const resets = read(KEYS.resets, {})
  resets[email] = { code, expires: Date.now() + 15 * 60 * 1000 }
  write(KEYS.resets, resets)
  return { sent: true, demoCode: code }
}

export async function resetPassword({ email, code, password }) {
  await delay()
  email = email.trim().toLowerCase()
  const resets = read(KEYS.resets, {})
  const entry = resets[email]
  if (!entry || entry.code !== code.trim() || entry.expires < Date.now()) throw new Error('That code is invalid or has expired.')
  const err = validatePassword(password)
  if (err) throw new Error(err)
  const users = read(KEYS.users, [])
  const user = users.find((u) => u.email === email)
  user.salt = uid()
  user.passwordHash = await hash(password, user.salt)
  write(KEYS.users, users)
  delete resets[email]
  write(KEYS.resets, resets)
}

// Cart persistence: per user, or a guest cart.
const cartKey = (userId) => `sn_cart_${userId ?? 'guest'}`
export const loadCart = (userId) => read(cartKey(userId), [])
export const saveCart = (userId, cart) => write(cartKey(userId), cart)

// Orders
const ordersKey = (userId) => `sn_orders_${userId}`
export async function placeOrder(userId, order) {
  await delay(700)
  const full = { id: `SN-${Date.now().toString(36).toUpperCase()}`, placedAt: new Date().toISOString(), status: 'Processing', ...order }
  if (order.payment?.reference && getOrders(userId).some((o) => o.payment?.reference === order.payment.reference)) throw new Error('This payment was already used for an order.')
  write(ordersKey(userId), [full, ...read(ordersKey(userId), [])])
  return full
}
export const getOrders = (userId) => read(ordersKey(userId), [])
export const getOrder = (userId, id) => getOrders(userId).find((o) => o.id === id)
