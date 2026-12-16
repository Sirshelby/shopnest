import { Link } from 'react-router-dom'
import { Heart, ShoppingCart } from 'lucide-react'
import { useShopper } from '../context/ShopperContext'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import { useAuth } from '../context/AuthContext'
import { useCatalogGate } from '../components/CatalogStatus'
import ProductCard from '../components/ProductCard'

export default function Wishlist() {
  const { wishlist } = useShopper()
  const { add } = useCart()
  const { user } = useAuth()
  const toast = useToast()
  const gate = useCatalogGate()
  if (gate) return gate
  const inStock = wishlist.filter((p) => p.stock > 0)
  const addAll = () => { inStock.forEach((p) => add(p.id)); toast(`Added ${inStock.length} ${inStock.length === 1 ? 'item' : 'items'} to cart`) }

  return (
    <div className="container-page py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Your wishlist</h1>
          <p className="mt-1 text-sm text-slate-500">{wishlist.length} saved {wishlist.length === 1 ? 'item' : 'items'}{!user && wishlist.length > 0 && ' · sign in to keep them on your account'}</p>
        </div>
        {inStock.length > 0 && <button onClick={addAll} className="btn-primary"><ShoppingCart className="size-4" /> Add all to cart</button>}
      </div>
      {wishlist.length === 0 ? (
        <div className="card mx-auto flex max-w-xl flex-col items-center px-6 py-14 text-center">
          <span className="grid size-20 place-items-center rounded-full bg-red-50 text-red-500"><Heart className="size-10" /></span>
          <p className="mt-6 text-xl font-bold text-slate-900">Nothing saved yet</p>
          <p className="mt-1 text-slate-500">Tap the heart on any product to save it for later.</p>
          <Link to="/shop" className="btn-primary mt-8">Browse gadgets</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">{wishlist.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      )}
    </div>
  )
}
