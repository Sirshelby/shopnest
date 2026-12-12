import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="TheShopNest home">
      <span className="grid size-9 place-items-center rounded-xl bg-accent-500 text-white shadow-sm"><ShoppingBag className="size-5" /></span>
      <span className={`text-xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-brand-900'}`}><span className={light ? 'text-brand-200' : 'text-brand-500'}>The</span>Shop<span className="text-accent-500">Nest</span></span>
    </Link>
  )
}
