import { formatMoney } from '../lib/format'

export default function Price({ product, large = false }) {
  const { priceCents, compareAtPriceCents } = product
  const off = compareAtPriceCents ? Math.round((1 - priceCents / compareAtPriceCents) * 100) : 0
  return (
    <div className="flex flex-wrap items-baseline gap-2">
      <span className={`font-bold text-slate-900 ${large ? 'text-3xl' : 'text-lg'}`}>{formatMoney(priceCents)}</span>
      {off > 0 && (
        <>
          <span className={`text-slate-400 line-through ${large ? 'text-base' : 'text-sm'}`}>{formatMoney(compareAtPriceCents)}</span>
          <span className="rounded-md bg-red-50 px-1.5 py-0.5 text-xs font-semibold text-red-600">-{off}%</span>
        </>
      )}
    </div>
  )
}
