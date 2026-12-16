// Live US dollar to naira rate, refreshed twice a day.
// DummyJSON prices are in dollars, so this keeps naira prices in line with the market.
// Source: open.er-api.com (free, no key). If it can't be reached we fall back to the last
// good rate, then to a fixed ₦1,500.
export const FALLBACK_RATE = 1500
const RATE_URL = 'https://open.er-api.com/v6/latest/USD'
const TTL = 12 * 60 * 60 * 1000

let cached = { rate: FALLBACK_RATE, updatedAt: null, live: false, at: 0 }

export async function getRate() {
  if (cached.live && Date.now() - cached.at < TTL) return cached
  try {
    const res = await fetch(RATE_URL, { signal: AbortSignal.timeout(5000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    const ngn = Number(data?.rates?.NGN)
    if (!Number.isFinite(ngn) || ngn < 100 || ngn > 100000) throw new Error('bad NGN rate')
    cached = { rate: Math.round(ngn), updatedAt: data.time_last_update_utc ?? new Date().toUTCString(), live: true, at: Date.now() }
  } catch (err) {
    console.warn('Exchange rate unavailable, using', cached.rate, '-', err.message)
    cached = { ...cached, at: Date.now() - TTL + 30 * 60 * 1000 } // try again in 30 minutes
  }
  return cached
}

export const rateInfo = async () => {
  const { rate, updatedAt, live } = await getRate()
  return { rate, updatedAt, live, source: live ? 'open.er-api.com' : 'fixed' }
}
