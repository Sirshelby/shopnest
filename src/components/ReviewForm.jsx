import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { getOrders } from '../lib/db'
import { addReview } from '../lib/store'

// Shoppers can review a product once they have ordered it.
export default function ReviewForm({ product }) {
  const { user } = useAuth()
  const toast = useToast()
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')

  if (!user) return <p className="text-sm text-slate-500"><Link to="/login" className="font-semibold text-brand-600 hover:underline">Sign in</Link> to review products you've bought.</p>
  const bought = getOrders(user.id).some((o) => o.status !== 'Cancelled' && o.items.some((i) => i.productId === product.id))
  if (!bought) return <p className="text-sm text-slate-500">Only shoppers who bought this item can review it, so every review is from a real buyer.</p>
  const mine = product.reviews?.find((r) => r.userId === user.id)

  const submit = (e) => {
    e.preventDefault()
    if (!rating) return setError('Pick a star rating.')
    if (comment.trim().length < 10) return setError('Tell other shoppers a bit more (at least 10 characters).')
    addReview(product.id, { userId: user.id, name: user.name.split(' ')[0], rating, comment: comment.trim().slice(0, 600) })
    setError('')
    setComment('')
    setRating(0)
    toast('Thanks! Your review is live.')
  }

  return (
    <form onSubmit={submit} className="card space-y-3 p-5">
      <p className="font-semibold text-slate-900">{mine ? 'Update your review' : 'Write a review'}</p>
      <div className="flex gap-1" role="radiogroup" aria-label="Your rating" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={`${n} star${n > 1 ? 's' : ''}`} onClick={() => setRating(n)} onMouseEnter={() => setHover(n)} className="p-0.5">
            <Star className={`size-7 ${(hover || rating) >= n ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
          </button>
        ))}
      </div>
      <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={3} maxLength={600} placeholder="What did you like or dislike? How's the battery, camera, build quality?" className="input resize-none" aria-label="Your review" />
      {error && <p className="text-xs text-red-600">{error}</p>}
      <button className="btn-primary">Post review</button>
    </form>
  )
}
