import { formatMoney } from '../lib/format'

export default function Price({ product, large = false, compact = false }) {
  const { priceKobo, compareAtPriceKobo } = product
  const off = compareAtPriceKobo ? Math.round((1 - priceKobo / compareAtPriceKobo) * 100) : 0
  return (
    <div className={`flex flex-wrap items-baseline ${compact ? 'gap-x-1.5 gap-y-0.5' : 'gap-2'}`}>
      <span className={`font-bold text-slate-900 ${large ? 'text-2xl sm:text-3xl' : compact ? 'w-full text-base sm:w-auto sm:text-lg' : 'text-lg'}`}>{formatMoney(priceKobo)}</span>
      {off > 0 && (
        <>
          <span className={`text-slate-400 line-through ${large ? 'text-base' : compact ? 'text-xs sm:text-sm' : 'text-sm'}`}>{formatMoney(compareAtPriceKobo)}</span>
          <span className="rounded-md bg-red-50 px-1.5 py-0.5 text-[11px] sm:text-xs font-semibold text-red-600">-{off}%</span>
        </>
      )}
    </div>
  )
}
