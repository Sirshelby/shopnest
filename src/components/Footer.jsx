import { Link } from 'react-router-dom'
import { Truck, ShieldCheck, RotateCcw, Headphones } from 'lucide-react'
import Logo from './Logo'
import InstallApp from './InstallApp'
import { useProducts } from '../context/ProductsContext'

const perks = [
  { icon: Truck, title: 'Nationwide delivery', text: `Free on orders over ₦150,000` },
  { icon: RotateCcw, title: '7-day free returns', text: 'Plus 1-year warranty on gadgets' },
  { icon: ShieldCheck, title: 'Pay your way', text: 'Card, transfer, USSD or pay on delivery' },
  { icon: Headphones, title: '24/7 AI assistant', text: 'Help whenever you need it' },
]

export default function Footer() {
  const { rate } = useProducts()
  return (
    <footer className="mt-20">
      <div className="border-y border-slate-200 bg-white">
        <div className="container-page grid gap-5 py-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {perks.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-50 text-accent-600"><Icon className="size-5" /></span>
              <div><p className="text-sm font-semibold text-slate-900">{title}</p><p className="text-xs text-slate-500">{text}</p></div>
            </div>
          ))}
        </div>
      </div>
      <div className="bg-brand-950 text-brand-100">
        <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3"><Logo light /><p className="text-sm">Nigeria's home for genuine phones, laptops and gadgets.</p><InstallApp /></div>
          <div><p className="mb-3 font-semibold text-white">Shop</p><ul className="space-y-2 text-sm"><li><Link className="hover:text-white" to="/shop">All products</Link></li><li><Link className="hover:text-white" to="/shop?deals=1">Today's deals</Link></li><li><Link className="hover:text-white" to="/shop?sort=rating">Top rated</Link></li></ul></div>
          <div><p className="mb-3 font-semibold text-white">Account</p><ul className="space-y-2 text-sm"><li><Link className="hover:text-white" to="/login">Sign in</Link></li><li><Link className="hover:text-white" to="/signup">Create account</Link></li><li><Link className="hover:text-white" to="/orders">Order history</Link></li><li><Link className="hover:text-white" to="/wishlist">Wishlist</Link></li><li><Link className="hover:text-white" to="/compare">Compare products</Link></li></ul></div>
          <div><p className="mb-3 font-semibold text-white">Newsletter</p><p className="mb-3 text-sm">Get 10% off your first order with code <span className="font-semibold text-accent-400">WELCOME10</span>.</p></div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs">© {new Date().getFullYear()} TheShopNest.{rate?.live && <> Prices follow today's exchange rate of ₦{rate.rate.toLocaleString('en-NG')} to $1.</>}</div>
      </div>
    </footer>
  )
}
