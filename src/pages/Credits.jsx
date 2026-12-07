import { photoCredits } from '../data/credits'

export default function Credits() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold text-slate-900">Photo credits</h1>
      <p className="mt-2 text-sm text-slate-600">
        Product photos are from Wikimedia Commons and are used under their free licences. Follow each link for the
        photographer and licence. Brand names belong to their owners; ShopNest is a demo store and prices are examples.
      </p>
      <ul className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {photoCredits.map((c) => (
          <li key={c.page} className="flex flex-col gap-1 px-4 py-3 text-sm sm:flex-row sm:justify-between">
            <span className="font-medium text-slate-800">{c.product}</span>
            <a href={c.page} target="_blank" rel="noreferrer" className="text-brand-700 underline hover:text-brand-900">{c.file}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}
