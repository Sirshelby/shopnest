import { Link } from 'react-router-dom'
import { ShoppingCart, Check, Heart } from 'lucide-react'
import { useShopper } from '../context/ShopperContext'
import { useState } from 'react'
import Rating from './Rating'
import Price from './Price'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

export default function ProductCard({ product }) {
  const { add } = useCart()
  const toast = useToast()
  const [added, setAdded] = useState(false)
  const { inWishlist, toggleWishlist } = useShopper()
  const saved = inWishlist(product.id)
  const onSave = () => toast(toggleWishlist(product.id) ? 'Saved to your wishlist' : 'Removed from your wishlist')
  const onAdd = () => {
    add(product.id)
    toast(`Added "${product.name}" to cart`)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }
  return (
    <div className="group card relative flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg">
      <Link to={`/product/${product.slug}`} className="relative block aspect-square bg-white p-3 sm:p-6">
        <img src={product.image} alt={product.name} loading="lazy" className="size-full object-contain transition duration-300 group-hover:scale-105" />
        <div className="absolute left-3 top-3 flex flex-col gap-1">
          {product.bestseller && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">Bestseller</span>}
          {product.isNew && <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[11px] font-semibold text-brand-700">New</span>}
        </div>
      </Link>
      <button onClick={onSave} className={`absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-white/90 shadow-sm ring-1 ring-slate-200 transition sm:right-3 sm:top-3 ${saved ? 'text-red-500' : 'text-slate-400 hover:text-red-500'}`} aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`} aria-pressed={saved}>
        <Heart className={`size-4 ${saved ? 'fill-current' : ''}`} />
      </button>
      <div className="flex flex-1 flex-col gap-1.5 border-t border-slate-100 p-3 sm:gap-2 sm:p-4">
        <span className="text-xs font-medium uppercase tracking-wide text-slate-400">{product.category}</span>
        <Link to={`/product/${product.slug}`} className="line-clamp-2 min-h-10 text-[13px] leading-5 sm:text-sm font-medium text-slate-800 hover:text-brand-600">{product.name}</Link>
        <Rating stars={product.rating.stars} count={product.rating.count} />
        <div className="mt-auto flex items-end justify-between gap-1.5 pt-1">
          <div className="min-w-0 flex-1"><Price product={product} compact /></div>
          <button onClick={onAdd} className={`grid size-9 shrink-0 sm:size-10 place-items-center rounded-full text-white transition ${added ? 'bg-emerald-500' : 'bg-accent-600 hover:bg-accent-700'}`} aria-label={`Add ${product.name} to cart`}>
            {added ? <Check className="size-4 sm:size-5" /> : <ShoppingCart className="size-4 sm:size-5" />}
          </button>
        </div>
      </div>
    </div>
  )
}
