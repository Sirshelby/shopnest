import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Loader2, Check } from 'lucide-react'
import AuthShell from '../components/AuthShell'
import PasswordInput from '../components/PasswordInput'
import FormError from '../components/FormError'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export function PasswordRules({ password }) {
  const rules = [['At least 8 characters', password.length >= 8], ['A letter and a number', /[A-Za-z]/.test(password) && /\d/.test(password)]]
  return (
    <ul className="mt-2 space-y-1">
      {rules.map(([label, ok]) => <li key={label} className={`flex items-center gap-1.5 text-xs ${ok ? 'text-emerald-600' : 'text-slate-400'}`}><Check className="size-3.5" />{label}</li>)}
    </ul>
  )
}

export default function Signup() {
  const { user, signUp } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const from = useLocation().state?.from ?? '/'
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  if (user && !loading) return <Navigate to={from} replace />
  const field = (k) => ({ value: form[k], onChange: (e) => setForm((f) => ({ ...f, [k]: e.target.value })) })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) return setError('Passwords do not match.')
    setLoading(true)
    try {
      const u = await signUp(form)
      toast(`Welcome to TheShopNest, ${u.name.split(' ')[0]}! Use WELCOME10 for 10% off.`)
      navigate(from, { replace: true })
    } catch (err) { setError(err.message); setLoading(false) }
  }

  return (
    <AuthShell title="Create your account" subtitle="It's free and takes less than a minute.">
      <FormError>{error}</FormError>
      <form onSubmit={submit} className="space-y-4">
        <div><label className="label" htmlFor="name">Full name</label><input id="name" required autoComplete="name" className="input" {...field('name')} /></div>
        <div><label className="label" htmlFor="email">Email</label><input id="email" type="email" required autoComplete="email" className="input" {...field('email')} /></div>
        <div><label className="label" htmlFor="password">Password</label><PasswordInput id="password" required autoComplete="new-password" {...field('password')} /><PasswordRules password={form.password} /></div>
        <div><label className="label" htmlFor="confirm">Confirm password</label><PasswordInput id="confirm" required autoComplete="new-password" {...field('confirm')} /></div>
        <button disabled={loading} className="btn-primary w-full py-3">{loading && <Loader2 className="size-4 animate-spin" />} Create account</button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">Already have an account? <Link to="/login" state={{ from }} className="font-semibold text-brand-600 hover:underline">Sign in</Link></p>
    </AuthShell>
  )
}
