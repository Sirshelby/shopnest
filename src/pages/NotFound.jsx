import { Link } from 'react-router-dom'
export default function NotFound() {
  return (
    <div className="container-page py-24 text-center">
      <p className="text-6xl font-extrabold text-accent-500">404</p>
      <h1 className="mt-4 text-2xl font-bold text-slate-900">We couldn't find that page</h1>
      <p className="mt-2 text-slate-500">It may have moved, or the link might be broken.</p>
      <Link to="/shop" className="btn-primary mt-8">Keep shopping</Link>
    </div>
  )
}
