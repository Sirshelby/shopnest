import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Smartphone, Tablet, Laptop, Headphones, BadgePercent } from 'lucide-react'
import { useProducts } from '../context/ProductsContext'
import { useCatalogGate } from '../components/CatalogStatus'
import ProductCard from '../components/ProductCard'
import { useShopper } from '../context/ShopperContext'

const icons = { Phones: Smartphone, Tablets: Tablet, Laptops: Laptop, Accessories: Headphones }

function Section({ title, link, children }) {
  return (
    <section className="container-page mt-14">
      <div className="mb-5 flex items-end justify-between">
        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">{title}</h2>
        {link && <Link to={link} className="flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700">See all <ArrowRight className="size-4" /></Link>}
      </div>
      {children}
    </section>
  )
}

export default function Home() {
  const { products, categories } = useProducts()
  const { recent } = useShopper()
  const gate = useCatalogGate()
  const deals = [...products].filter((p) => p.compareAtPriceKobo).sort((a, b) => b.compareAtPriceKobo / b.priceKobo - a.compareAtPriceKobo / a.priceKobo).slice(0, 4)
  const maxOff = deals.length ? Math.round((1 - deals[0].priceKobo / deals[0].compareAtPriceKobo) * 100) : 0
  const bestsellers = [...products].sort((a, b) => b.rating.stars - a.rating.stars).slice(0, 8)
  // Hero: the best-rated in-stock product from three different categories
  const heroItems = ['Phones', 'Laptops', 'Accessories']
    .map((c) => products.filter((p) => p.category === c && p.stock > 0).sort((a, b) => b.rating.stars - a.rating.stars)[0])
    .filter(Boolean)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-900 bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
        <div className="absolute -right-24 -top-24 size-96 rounded-full bg-accent-500/20 blur-3xl" />
        <div className="container-page relative grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <div className="text-white">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-accent-100 ring-1 ring-white/20"><Sparkles className="size-3.5" /> New: shop with our AI assistant</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">The latest gadgets,<br /><span className="text-accent-400">delivered to your door.</span></h1>
            <p className="mt-4 max-w-lg text-lg text-brand-100">Phones, laptops, audio and smart gadgets at honest naira prices. Delivery to all 36 states, pay on delivery, and a 1-year warranty.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="btn-primary px-7 py-3 text-base">Shop now <ArrowRight className="size-4" /></Link>
              <Link to="/shop?deals=1" className="btn border border-white/30 px-7 py-3 text-base text-white hover:bg-white/10">View deals</Link>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {heroItems.map((p, i) => (
              <Link key={p.id} to={`/product/${p.slug}`} className={`rounded-3xl bg-white p-4 shadow-2xl transition hover:-translate-y-1 ${i === 1 ? 'translate-y-6' : ''}`}>
                <img src={p.image} alt={p.name} className="aspect-square w-full object-contain" />
                <p className="mt-2 truncate text-xs font-medium text-slate-600">{p.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <Section title="Shop by category">
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-4">
          {categories.map((c) => {
            const Icon = icons[c] ?? Smartphone
            return (
              <Link key={c} to={`/shop?category=${encodeURIComponent(c)}`} className="card flex flex-col items-center gap-2 px-2 py-5 text-center transition hover:border-accent-400 hover:shadow-md">
                <span className="grid size-12 place-items-center rounded-full bg-brand-50 text-brand-700"><Icon className="size-6" /></span>
                <span className="text-xs font-semibold leading-tight text-slate-700 sm:text-sm">{c}</span>
              </Link>
            )
          })}
        </div>
      </Section>

      {gate ?? (<>
      {/* Deals banner */}
      <Section title="Today's deals" link="/shop?deals=1">
        <div className="grid gap-4 lg:grid-cols-5">
          <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-accent-600 to-accent-700 p-6 text-white lg:col-span-1">
            <BadgePercent className="size-10" />
            <div><p className="text-2xl font-extrabold leading-tight">{maxOff ? `Up to ${maxOff}% off` : 'Great deals'}</p><p className="mt-1 text-sm text-white">Limited-time prices on top gadgets.</p></div>
            <Link to="/shop?deals=1" className="btn mt-4 bg-white text-accent-700 hover:bg-accent-50">Shop deals</Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-4">
            {deals.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </Section>

      <Section title="Top rated" link="/shop?sort=rating">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {bestsellers.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </Section>

      {recent.length > 0 && (
        <Section title="Recently viewed">
          <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
            {recent.slice(0, 8).map((p) => <div key={p.id} className="w-40 shrink-0 snap-start sm:w-52"><ProductCard product={p} /></div>)}
          </div>
        </Section>
      )}
      </>)}

      {/* Promo */}
      <section className="container-page mt-14">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand-950 p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div><p className="text-sm font-semibold uppercase tracking-wider text-accent-400">New here?</p><p className="mt-1 text-2xl font-bold sm:text-3xl">Take 10% off your first order</p><p className="mt-1 text-brand-100">Use code <span className="font-semibold text-white">WELCOME10</span> at checkout.</p></div>
          <Link to="/signup" className="btn-primary px-7 py-3 text-base">Create free account</Link>
        </div>
      </section>
    </>
  )
}
