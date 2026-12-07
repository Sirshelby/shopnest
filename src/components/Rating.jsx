import { Star } from 'lucide-react'

export default function Rating({ stars, count, size = 'sm' }) {
  const px = size === 'lg' ? 'size-5' : 'size-4'
  return (
    <div className="flex items-center gap-1.5" aria-label={`${stars} out of 5 stars`}>
      <div className="flex">
        {[1, 2, 3, 4, 5].map((i) => {
          const fill = Math.max(0, Math.min(1, stars - (i - 1)))
          return (
            <span key={i} className={`relative ${px}`}>
              <Star className={`absolute inset-0 ${px} text-slate-300`} fill="currentColor" strokeWidth={0} />
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star className={`${px} text-amber-400`} fill="currentColor" strokeWidth={0} />
              </span>
            </span>
          )
        })}
      </div>
      {count != null && <span className="text-xs font-medium text-brand-600">{count.toLocaleString()}</span>}
    </div>
  )
}
