import { Link } from 'react-router-dom'
import { Truck, ShieldCheck, RotateCcw, Headphones } from 'lucide-react'
import Logo from './Logo'

const perks = [
  { icon: Truck, title: 'Free standard shipping', text: 'On every order, no minimum' },
  { icon: RotateCcw, title: '30-day returns', text: 'Hassle-free and free of charge' },
  { icon: ShieldCheck, title: 'Secure checkout', text: 'Your data is always protected' },
  { icon: Headphones, title: '24/7 AI assistant', text: 'Help whenever you need it' },
]

export default function Footer() {
  return (
    <footer className="mt-20">
      <div className="border-y border-slate-200 bg-white">
        <div className="container-page grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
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
          <div className="space-y-3"><Logo light /><p className="text-sm">Everyday essentials, fashion and home, picked for quality and delivered fast.</p></div>
          <div><p className="mb-3 font-semibold text-white">Shop</p><ul className="space-y-2 text-sm"><li><Link className="hover:text-white" to="/shop">All products</Link></li><li><Link className="hover:text-white" to="/shop?deals=1">Today's deals</Link></li><li><Link className="hover:text-white" to="/shop?sort=rating">Top rated</Link></li></ul></div>
          <div><p className="mb-3 font-semibold text-white">Account</p><ul className="space-y-2 text-sm"><li><Link className="hover:text-white" to="/login">Sign in</Link></li><li><Link className="hover:text-white" to="/signup">Create account</Link></li><li><Link className="hover:text-white" to="/orders">Order history</Link></li></ul></div>
          <div><p className="mb-3 font-semibold text-white">Newsletter</p><p className="mb-3 text-sm">Get 10% off your first order with code <span className="font-semibold text-accent-400">WELCOME10</span>.</p></div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs">© {new Date().getFullYear()} ShopNest. A demo store built with React & Tailwind CSS.</div>
      </div>
    </footer>
  )
}
