import { Star } from 'lucide-react'
import type { DemoReview } from '../data/reviews'

interface ReviewCardProps {
  review: DemoReview
}

export function ReviewCard({ review }: ReviewCardProps) {
  const initials = review.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <article className="surface-card theme-transition flex h-full flex-col rounded-2xl p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div
          className="flex items-center gap-0.5 text-[#E87932]"
          aria-label={`${review.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              className={`h-4 w-4 ${
                index < review.rating ? 'fill-[#E87932] text-[#E87932]' : 'text-secondary-theme/40'
              }`}
            />
          ))}
        </div>
        <span className="rounded-full border border-subtle px-2.5 py-0.5 text-[11px] font-medium text-secondary-theme">
          {review.tag}
        </span>
      </div>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-primary-theme/90">
        “{review.comment}”
      </p>

      <div className="mt-4 flex items-center gap-3 border-t border-subtle pt-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E87932]/15 text-xs font-bold text-[#E87932]">
          {initials}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-primary-theme">{review.name}</p>
          <p className="truncate text-[11px] text-secondary-theme">{review.date}</p>
        </div>
      </div>
    </article>
  )
}
