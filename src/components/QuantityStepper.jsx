import { Minus, Plus } from 'lucide-react'

export default function QuantityStepper({ value, onChange, max = 10 }) {
  return (
    <div className="inline-flex items-center rounded-full border border-slate-300 bg-white">
      <button type="button" className="grid size-9 place-items-center rounded-full text-slate-600 hover:bg-slate-100 disabled:opacity-40" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity"><Minus className="size-4" /></button>
      <span className="w-8 text-center text-sm font-semibold tabular-nums">{value}</span>
      <button type="button" className="grid size-9 place-items-center rounded-full text-slate-600 hover:bg-slate-100 disabled:opacity-40" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Increase quantity"><Plus className="size-4" /></button>
    </div>
  )
}
