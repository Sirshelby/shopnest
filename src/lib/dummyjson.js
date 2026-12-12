// Product data comes from the DummyJSON REST API (https://dummyjson.com/docs/products).
// This file is plain JS with no React, so the chatbot server can use it too.

export const API_BASE = 'https://dummyjson.com'

// TheShopNest only sells electronics, so we load just these DummyJSON categories.
export const CATEGORY_MAP = {
  smartphones: 'Phones',
  tablets: 'Tablets',
  laptops: 'Laptops',
  'mobile-accessories': 'Accessories',
}
export const categories = Object.values(CATEGORY_MAP)

// DummyJSON prices are in US dollars. We show naira, so convert at a fixed demo rate
// and round to the nearest ₦500 so prices look like real shelf prices.
export const USD_TO_NGN = 1500
const toKobo = (usd) => Math.round((usd * USD_TO_NGN) / 500) * 500 * 100

export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export function mapProduct(p) {
  const priceKobo = toKobo(p.price)
  const compareAtPriceKobo = p.discountPercentage >= 5 ? toKobo(p.price / (1 - p.discountPercentage / 100)) : null
  const reviews = (p.reviews ?? []).map((r) => ({ name: r.reviewerName, rating: r.rating, comment: r.comment, date: r.date }))
  const features = [
    p.brand && `Brand: ${p.brand}`,
    p.warrantyInformation,
    p.shippingInformation,
    p.returnPolicy,
    p.weight && `Weight: ${p.weight} g`,
    p.sku && `SKU: ${p.sku}`,
  ].filter(Boolean)
  return {
    id: `dj-${p.id}`,
    apiId: p.id,
    slug: `${slugify(p.title)}-${p.id}`,
    name: p.title,
    brand: p.brand ?? null,
    image: p.thumbnail,
    images: p.images?.length ? p.images : [p.thumbnail],
    category: CATEGORY_MAP[p.category] ?? p.category,
    rating: { stars: Math.round(p.rating * 2) / 2, count: reviews.length },
    reviews,
    priceKobo,
    compareAtPriceKobo: compareAtPriceKobo && compareAtPriceKobo > priceKobo ? compareAtPriceKobo : null,
    keywords: [...(p.tags ?? []), p.brand, p.category].filter(Boolean).map((k) => String(k).toLowerCase()),
    description: p.description,
    features,
    stock: p.stock ?? 0,
    availability: p.availabilityStatus ?? (p.stock > 0 ? 'In Stock' : 'Out of Stock'),
    isNew: false,
    bestseller: p.rating >= 4.5,
  }
}

export async function fetchCatalog(fetchImpl = fetch) {
  const lists = await Promise.all(
    Object.keys(CATEGORY_MAP).map(async (slug) => {
      const res = await fetchImpl(`${API_BASE}/products/category/${slug}?limit=0`)
      if (!res.ok) throw new Error(`DummyJSON ${slug}: HTTP ${res.status}`)
      const data = await res.json()
      return data.products ?? []
    }),
  )
  return lists.flat().map(mapProduct)
}
