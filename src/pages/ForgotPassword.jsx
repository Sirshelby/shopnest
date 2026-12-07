import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Loader2, MailCheck } from 'lucide-react'
import AuthShell from '../components/AuthShell'
import PasswordInput from '../components/PasswordInput'
import FormError from '../components/FormError'
import { PasswordRules } from './Signup'
import { requestPasswordReset, resetPassword } from '../lib/db'

export default function ForgotPassword() {
  const navigate = useNavigate()
  const [step, setStep] = useState('email') // email -> reset
  const [email, setEmail] = useState('')
  const [demoCode, setDemoCode] = useState(null)
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const sendCode = async (e) => {
    e.preventDefault(); setError(''); setLoading(true)
    const res = await requestPasswordReset(email)
    setDemoCode(res.demoCode); setStep('reset'); setLoading(false)
  }
  const submitReset = async (e) => {
    e.preventDefault(); setError('')
    if (password !== confirm) return setError('Passwords do not match.')
    setLoading(true)
    try {
      await resetPassword({ email, code, password })
      navigate('/login', { replace: true, state: { reset: true, email } })
    } catch (err) { setError(err.message); setLoading(false) }
  }

  if (step === 'email')
    return (
      <AuthShell title="Forgot your password?" subtitle="Enter your account email and we'll send you a 6-digit reset code.">
        <form onSubmit={sendCode} className="space-y-4">
          <div><label className="label" htmlFor="email">Email</label><input id="email" type="email" required autoComplete="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <button disabled={loading} className="btn-primary w-full py-3">{loading && <Loader2 className="size-4 animate-spin" />} Send reset code</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">Remembered it? <Link to="/login" className="font-semibold text-brand-600 hover:underline">Back to sign in</Link></p>
      </AuthShell>
    )

  return (
    <AuthShell title="Reset your password" subtitle={`If an account exists for ${email}, we've sent a reset code.`}>
      <div className="mb-4 flex items-start gap-3 rounded-xl bg-brand-50 p-3 text-sm text-brand-800">
        <MailCheck className="mt-0.5 size-5 shrink-0" />
        {demoCode ? <span>Demo mode: no email is sent, so here is your code: <span className="font-mono text-base font-bold tracking-widest">{demoCode}</span></span> : <span>Check your inbox for the code. (Demo: no account was found for this email.)</span>}
      </div>
      <FormError>{error}</FormError>
      <form onSubmit={submitReset} className="space-y-4">
        <div><label className="label" htmlFor="code">6-digit code</label><input id="code" required inputMode="numeric" maxLength={6} className="input font-mono tracking-widest" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} /></div>
        <div><label className="label" htmlFor="pw">New password</label><PasswordInput id="pw" required autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} /><PasswordRules password={password} /></div>
        <div><label className="label" htmlFor="pw2">Confirm new password</label><PasswordInput id="pw2" required autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} /></div>
        <button disabled={loading} className="btn-primary w-full py-3">{loading && <Loader2 className="size-4 animate-spin" />} Update password</button>
      </form>
      <button onClick={() => { setStep('email'); setCode(''); setError('') }} className="mt-6 w-full text-center text-sm font-semibold text-brand-600 hover:underline">Use a different email</button>
    </AuthShell>
  )
}
