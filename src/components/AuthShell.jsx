import { ShieldCheck, Truck, Sparkles } from 'lucide-react'

export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="container-page grid min-h-[calc(100vh-8rem)] items-center gap-10 py-10 lg:grid-cols-2">
      <div className="hidden rounded-3xl bg-brand-900 bg-gradient-to-br from-brand-900 to-brand-700 p-10 text-white lg:block">
        <p className="text-3xl font-extrabold leading-tight">Shop smarter with <span className="text-accent-400">TheShopNest</span>.</p>
        <ul className="mt-8 space-y-5 text-brand-100">
          <li className="flex gap-3"><Truck className="size-6 shrink-0 text-accent-400" /> Fast delivery across all 36 states, plus 7-day free returns.</li>
          <li className="flex gap-3"><Sparkles className="size-6 shrink-0 text-accent-400" /> A personal AI shopping assistant, any time.</li>
          <li className="flex gap-3"><ShieldCheck className="size-6 shrink-0 text-accent-400" /> Track every order from checkout to doorstep.</li>
        </ul>
      </div>
      <div className="card animate-fade-up mx-auto w-full max-w-md p-8">
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
        <div className="mt-6">{children}</div>
      </div>
    </div>
  )
}
