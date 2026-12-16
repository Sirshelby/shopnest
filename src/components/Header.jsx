import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom'
import { Search, ShoppingCart, User, Package, LogOut, Menu, X, ChevronDown, Heart, LayoutDashboard, Scale } from 'lucide-react'
import { useShopper } from '../context/ShopperContext'
import { isAdmin } from '../lib/db'
import Logo from './Logo'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { categories } from '../lib/dummyjson'

function SearchBar({ onDone }) {
  const [params] = useSearchParams()
  const [q, setQ] = useState(params.get('q') ?? '')
  const navigate = useNavigate()
  const submit = (e) => {
    e.preventDefault()
    navigate(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : '/shop')
    onDone?.()
  }
  return (
    <form onSubmit={submit} className="relative w-full" role="search">
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products, brands and categories" className="w-full rounded-full border-0 bg-white py-2.5 pl-4 pr-12 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-accent-400/40" aria-label="Search products" />
      <button className="absolute right-1 top-1 grid size-8 place-items-center rounded-full bg-accent-500 text-white hover:bg-accent-600" aria-label="Search"><Search className="size-4" /></button>
    </form>
  )
}

function AccountMenu() {
  const { user, logOut } = useAuth()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const navigate = useNavigate()
  useEffect(() => {
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false)
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  if (!user)
    return (
      <Link to="/login" className="flex items-center gap-2 rounded-full px-2 py-2 text-sm text-white hover:bg-white/10 sm:px-3">
        <User className="size-5" />
        <span className="hidden leading-tight lg:block"><span className="block text-[11px] text-brand-100">Hello, sign in</span><span className="font-semibold">Account</span></span>
      </Link>
    )
  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen((o) => !o)} className="flex items-center gap-2 rounded-full px-1.5 py-2 sm:px-3 text-sm text-white hover:bg-white/10" aria-expanded={open}>
        <span className="grid size-7 place-items-center rounded-full bg-accent-500 text-xs font-bold">{user.name[0]?.toUpperCase()}</span>
        <span className="hidden leading-tight lg:block text-left"><span className="block text-[11px] text-brand-100">Hello, {user.name.split(' ')[0]}</span><span className="font-semibold">Account</span></span>
        <ChevronDown className="hidden size-4 lg:block" />
      </button>
      {open && (
        <div className="animate-fade-up absolute right-0 mt-2 w-56 overflow-hidden rounded-xl bg-white py-1 text-sm text-slate-700 shadow-xl ring-1 ring-slate-200">
          <div className="border-b border-slate-100 px-4 py-3"><p className="font-semibold text-slate-900">{user.name}</p><p className="truncate text-xs text-slate-500">{user.email}</p></div>
          {isAdmin(user) && <Link to="/admin" onClick={() => setOpen(false)} className="flex items-center gap-2 px-4 py-2.5 font-semibold text-brand-700 hover:bg-slate-50"><LayoutDashboard className="size-4" /> Admin dashboard</Link>}
          <Link to="/orders" onClick={() => setOpen(false)} className="flex items-center gap-2 px-4 py-2.5 hover:bg-slate-50"><Package className="size-4" /> Your orders</Link>
          <Link to="/wishlist" onClick={() => setOpen(false)} className="flex items-center gap-2 px-4 py-2.5 hover:bg-slate-50"><Heart className="size-4" /> Wishlist</Link>
          <Link to="/compare" onClick={() => setOpen(false)} className="flex items-center gap-2 px-4 py-2.5 hover:bg-slate-50"><Scale className="size-4" /> Compare</Link>
          <button onClick={() => { logOut(); setOpen(false); navigate('/') }} className="flex w-full items-center gap-2 px-4 py-2.5 hover:bg-slate-50"><LogOut className="size-4" /> Sign out</button>
        </div>
      )}
    </div>
  )
}

export default function Header() {
  const { count } = useCart()
  const { wishlist } = useShopper()
  const [mobileOpen, setMobileOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 shadow-md">
      <div className="bg-brand-950 text-white">
        <div className="container-page flex h-16 items-center gap-2 sm:gap-4">
          <button className="text-white md:hidden" onClick={() => setMobileOpen((o) => !o)} aria-label="Menu">{mobileOpen ? <X /> : <Menu />}</button>
          <Logo light />
          <div className="mx-4 hidden flex-1 md:block"><SearchBar /></div>
          <nav className="ml-auto flex items-center sm:gap-1">
            <Link to="/orders" className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm text-white hover:bg-white/10 sm:flex">
              <span className="leading-tight"><span className="block text-[11px] text-brand-100">Returns</span><span className="font-semibold">& Orders</span></span>
            </Link>
            <AccountMenu />
            <Link to="/wishlist" className="relative grid size-9 place-items-center rounded-full text-white hover:bg-white/10 sm:size-10" aria-label={`Wishlist, ${wishlist.length} items`}>
              <Heart className="size-5" />
              {wishlist.length > 0 && <span className="absolute right-0.5 top-0.5 grid min-w-4 place-items-center rounded-full bg-accent-600 px-1 text-[10px] font-bold">{wishlist.length}</span>}
            </Link>
            <Link to="/cart" className="relative flex items-center gap-2 rounded-full py-2 pl-1.5 pr-2 text-sm font-semibold text-white hover:bg-white/10 sm:px-3" aria-label={`Cart, ${count} items`}>
              <ShoppingCart className="size-6" />
              <span className="absolute left-4 top-0.5 grid min-w-5 sm:left-6 place-items-center rounded-full bg-accent-600 px-1 text-[11px] font-bold">{count}</span>
              <span className="hidden sm:inline">Cart</span>
            </Link>
          </nav>
        </div>
        <div className="container-page pb-3 md:hidden"><SearchBar /></div>
      </div>
      <div className={`bg-brand-900 text-white ${mobileOpen ? 'block' : 'hidden md:block'}`}>
        <div className="container-page flex flex-col gap-1 py-2 text-sm md:flex-row md:items-center md:gap-6 md:overflow-x-auto md:py-0">
          <NavLink to="/shop" end onClick={() => setMobileOpen(false)} className="whitespace-nowrap py-2 font-semibold text-white hover:text-accent-400">All products</NavLink>
          {categories.map((c) => (
            <NavLink key={c} to={`/shop?category=${encodeURIComponent(c)}`} onClick={() => setMobileOpen(false)} className="whitespace-nowrap py-2 text-brand-100 hover:text-accent-400">{c}</NavLink>
          ))}
          <NavLink to="/shop?deals=1" onClick={() => setMobileOpen(false)} className="whitespace-nowrap py-2 font-semibold text-accent-400 hover:text-accent-100 md:ml-auto">Today's deals</NavLink>
        </div>
      </div>
    </header>
  )
}
