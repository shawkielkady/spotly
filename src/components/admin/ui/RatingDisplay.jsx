import { Star } from 'lucide-react'

export default function RatingDisplay({ rating = 5, count }) {
  const fullStars = Math.round(rating)

  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="flex items-center gap-0.5 text-amber-400">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={14}
            className={i < fullStars ? 'fill-amber-400' : 'text-neutral-200'}
          />
        ))}
      </div>
      <span className="text-xs font-extrabold text-neutral">{rating}</span>
      {count !== undefined && (
        <span className="text-[11px] font-medium text-neutral-500">
          ({count})
        </span>
      )}
    </div>
  )
}

