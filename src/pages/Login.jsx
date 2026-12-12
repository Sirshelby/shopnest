import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import AuthShell from '../components/AuthShell'
import PasswordInput from '../components/PasswordInput'
import FormError from '../components/FormError'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export default function Login() {
  const { user, logIn } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from ?? '/'
  const [email, setEmail] = useState(location.state?.email ?? '')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  if (user && !loading) return <Navigate to={from} replace />

  const submit = async (e) => {
    e.preventDefault()
    setError(''); setLoading(true)
    try {
      const u = await logIn({ email, password })
      toast(`Welcome back, ${u.name.split(' ')[0]}!`)
      navigate(from, { replace: true })
    } catch (err) { setError(err.message); setLoading(false) }
  }

  return (
    <AuthShell title="Sign in" subtitle={from === '/checkout' ? 'Sign in to finish checking out. Your cart is saved.' : 'Welcome back! Sign in to your account.'}>
      {location.state?.reset && <div className="mb-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">Password updated. Sign in with your new password.</div>}
      <FormError>{error}</FormError>
      <form onSubmit={submit} className="space-y-4">
        <div><label className="label" htmlFor="email">Email</label><input id="email" type="email" required autoComplete="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div>
          <div className="flex items-center justify-between"><label className="label" htmlFor="password">Password</label><Link to="/forgot-password" className="mb-1.5 text-xs font-semibold text-brand-600 hover:underline">Forgot password?</Link></div>
          <PasswordInput id="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button disabled={loading} className="btn-primary w-full py-3">{loading && <Loader2 className="size-4 animate-spin" />} Sign in</button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">New to TheShopNest? <Link to="/signup" state={{ from }} className="font-semibold text-brand-600 hover:underline">Create an account</Link></p>
    </AuthShell>
  )
}
