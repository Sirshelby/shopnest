// Paystack payments (card, bank transfer, USSD). Turned on by setting PAYSTACK_SECRET_KEY.
// The browser never sees the secret key: the server starts the transaction and checks the
// result with Paystack before the order is marked as paid.
const API = 'https://api.paystack.co'
export const paystackEnabled = () => Boolean(process.env.PAYSTACK_SECRET_KEY)

async function call(path, init = {}) {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, 'Content-Type': 'application/json', ...init.headers },
    signal: AbortSignal.timeout(15000),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.status) throw new Error(data.message || `Paystack HTTP ${res.status}`)
  return data.data
}

export async function initTransaction({ email, amountKobo, metadata }) {
  if (!paystackEnabled()) return { status: 503, body: { error: 'Online payments are not set up yet.' } }
  const amount = Math.round(Number(amountKobo))
  if (!/^\S+@\S+\.\S+$/.test(String(email ?? '')) || !Number.isFinite(amount) || amount < 10000 || amount > 5_000_000_000)
    return { status: 400, body: { error: 'Invalid payment details.' } }
  try {
    const data = await call('/transaction/initialize', {
      method: 'POST',
      body: JSON.stringify({ email, amount, currency: 'NGN', channels: ['card', 'bank_transfer', 'ussd', 'bank'], metadata: metadata ?? {} }),
    })
    return { status: 200, body: { accessCode: data.access_code, reference: data.reference } }
  } catch (err) {
    console.error('Paystack init failed', err.message)
    return { status: 502, body: { error: 'Could not start the payment. Please try again.' } }
  }
}

export async function verifyTransaction(reference) {
  if (!paystackEnabled()) return { status: 503, body: { error: 'Online payments are not set up yet.' } }
  if (!/^[\w.=-]{4,100}$/.test(String(reference ?? ''))) return { status: 400, body: { error: 'Invalid reference.' } }
  try {
    const data = await call(`/transaction/verify/${encodeURIComponent(reference)}`)
    return { status: 200, body: { paid: data.status === 'success', amountKobo: data.amount, channel: data.channel, reference: data.reference } }
  } catch (err) {
    console.error('Paystack verify failed', err.message)
    return { status: 502, body: { error: 'Could not confirm the payment yet.' } }
  }
}
