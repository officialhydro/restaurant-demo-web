import { ArrowLeft, BookOpen, ExternalLink, Info, MessageCircle, Star, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  buildFeedbackWhatsAppUrl,
  GOOGLE_REVIEW_URL,
  RATING_LABELS,
} from '../data/restaurant'

interface FeedbackModalProps {
  tableNumber: string | null
  onBack: () => void
  onClose: () => void
}

const STARS = [1, 2, 3, 4, 5] as const

export function FeedbackModal({ tableNumber, onBack, onClose }: FeedbackModalProps) {
  const [selectedRating, setSelectedRating] = useState<number | null>(null)
  const [hoveredRating, setHoveredRating] = useState<number | null>(null)
  const [showReviewNotice, setShowReviewNotice] = useState(false)

  const displayRating = hoveredRating ?? selectedRating ?? 0
  const hasGoogleReviewUrl = GOOGLE_REVIEW_URL.trim().length > 0
  const whatsappUrl = buildFeedbackWhatsAppUrl(selectedRating, tableNumber)

  const handleGoogleReviewClick = () => {
    if (!hasGoogleReviewUrl) {
      setShowReviewNotice(true)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="feedback-modal-heading"
      className="glass-panel animate-fade-up relative w-full max-w-md overflow-hidden rounded-[28px] p-5 shadow-2xl sm:max-w-lg sm:p-7"
    >
      {/* Top Bar: Back + Close */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to welcome screen"
          className="theme-transition inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-subtle bg-[var(--glass-highlight)] px-3 text-xs font-medium text-secondary-theme hover:border-[#E87932]/50 hover:text-primary-theme focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back</span>
        </button>

        {tableNumber && (
          <span className="rounded-full border border-[#E87932]/30 bg-[#E87932]/12 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#E87932]">
            Table {tableNumber}
          </span>
        )}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close feedback modal"
          className="theme-transition inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-subtle bg-[var(--glass-highlight)] text-secondary-theme hover:border-[#E87932]/50 hover:text-primary-theme focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Heading */}
      <div className="mt-5 text-center">
        <h2
          id="feedback-modal-heading"
          className="font-display text-2xl font-extrabold tracking-tight text-primary-theme sm:text-[26px]"
        >
          How Was Your Experience?
        </h2>
        <p className="mt-1.5 text-sm text-secondary-theme">
          Your feedback helps us improve.
        </p>
      </div>

      {/* Five Selectable Stars */}
      <div
        className="mt-6 flex flex-col items-center"
        onMouseLeave={() => setHoveredRating(null)}
      >
        <div
          className="flex items-center justify-center gap-1.5 sm:gap-2.5"
          role="radiogroup"
          aria-label="Select a star rating"
        >
          {STARS.map((star) => {
            const isActive = star <= displayRating
            const isSelected = selectedRating === star
            return (
              <button
                key={star}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={`${star} ${star === 1 ? 'star' : 'stars'} — ${RATING_LABELS[star]}`}
                onClick={() => setSelectedRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                className={`theme-transition inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-2xl border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932] sm:h-14 sm:w-14 ${
                  isSelected
                    ? 'scale-105 border-[#E87932] bg-[#E87932]/15'
                    : isActive
                      ? 'border-[#E87932]/40 bg-[#E87932]/10'
                      : 'border-subtle surface-card hover:border-[#E87932]/40'
                }`}
              >
                <Star
                  className={`h-6 w-6 transition-all duration-150 sm:h-7 sm:w-7 ${
                    isActive
                      ? 'fill-[#E87932] text-[#E87932]'
                      : 'text-secondary-theme/60'
                  }`}
                />
              </button>
            )
          })}
        </div>

        {/* Selected Rating Label */}
        <div className="mt-3 min-h-[26px] text-center" aria-live="polite">
          {displayRating > 0 ? (
            <p className="text-sm font-bold text-[#E87932]">
              {displayRating} / 5 — {RATING_LABELS[displayRating]}
            </p>
          ) : (
            <p className="text-xs font-medium text-secondary-theme">
              Tap a star to rate your visit
            </p>
          )}
        </div>
      </div>

      {/* Action Buttons — Always equally available regardless of star rating */}
      <div className="mt-5 grid grid-cols-1 gap-2.5">
        {hasGoogleReviewUrl ? (
          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-bold uppercase tracking-wider shadow-sm"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Share Google Review</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={handleGoogleReviewClick}
            className="btn-accent inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-bold uppercase tracking-wider shadow-sm"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Share Google Review</span>
          </button>
        )}

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="theme-transition inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-subtle surface-card px-5 text-sm font-bold uppercase tracking-wider text-primary-theme hover:border-[#E87932]/60 hover:text-[#E87932]"
        >
          <MessageCircle className="h-4 w-4 text-[#E87932]" />
          <span>Contact Manager</span>
        </a>
      </div>

      {/* Notice when GOOGLE_REVIEW_URL is not yet configured */}
      {showReviewNotice && !hasGoogleReviewUrl && (
        <div className="mt-3 flex items-start gap-2 rounded-2xl border border-[#E87932]/30 bg-[#E87932]/10 p-3 text-xs leading-relaxed text-primary-theme">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E87932]" />
          <p>
            The Google review link is intentionally left unconfigured for this demo. Set{' '}
            <code className="rounded bg-black/15 px-1 py-0.5 font-mono text-[11px] dark:bg-white/10">
              GOOGLE_REVIEW_URL
            </code>{' '}
            in <code className="font-mono text-[11px]">src/data/restaurant.ts</code> to enable this
            restaurant’s genuine Google review page.
          </p>
        </div>
      )}

      {/* Footer Return Links */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-subtle pt-4 text-xs">
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer font-medium text-secondary-theme transition-colors hover:text-[#E87932]"
        >
          ← Return to Welcome
        </button>
        <Link
          to="/menu"
          className="inline-flex items-center gap-1.5 font-semibold text-[#E87932] hover:underline"
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>View Digital Menu</span>
        </Link>
      </div>
    </div>
  )
}
