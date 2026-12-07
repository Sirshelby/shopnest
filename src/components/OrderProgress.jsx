const steps = ['Ordered', 'Shipped', 'Out for delivery', 'Delivered']
export default function OrderProgress({ step }) {
  return (
    <div>
      <div className="relative h-2 rounded-full bg-slate-200">
        <div className="absolute inset-y-0 left-0 rounded-full bg-emerald-500 transition-all" style={{ width: `${Math.max(6, (step / 3) * 100)}%` }} />
      </div>
      <div className="mt-2 grid grid-cols-4 text-[11px] font-medium sm:text-xs">
        {steps.map((s, i) => <span key={s} className={`${i === 0 ? 'text-left' : i === 3 ? 'text-right' : 'text-center'} ${i <= step ? 'text-emerald-700' : 'text-slate-400'}`}>{s}</span>)}
      </div>
    </div>
  )
}
