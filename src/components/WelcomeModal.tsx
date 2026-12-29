import { ArrowRight, BookOpen, Gift, Star, UtensilsCrossed, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { restaurantInfo } from '../data/restaurant'

interface WelcomeModalProps {
  tableNumber: string | null
  onOpenFeedback: () => void
  onOpenSubscribe: () => void
  onClose?: () => void
}

export function WelcomeModal({
  tableNumber,
  onOpenFeedback,
  onOpenSubscribe,
  onClose,
}: WelcomeModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-heading"
      className="glass-panel animate-fade-up relative w-full max-w-md overflow-hidden rounded-[28px] p-5 shadow-2xl sm:max-w-lg sm:p-7"
    >
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close welcome dialog"
          className="theme-transition absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-subtle bg-[var(--glass-highlight)] text-secondary-theme hover:border-[#E87932]/50 hover:text-primary-theme focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932]"
        >
          <X className="h-4 w-4" />
        </button>
      )}

      {/* Brand Header */}
      <div className="flex flex-col items-center text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E87932] text-white shadow-md">
          <UtensilsCrossed className="h-6 w-6" strokeWidth={2.2} />
        </span>
        <p className="mt-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-secondary-theme">
          {restaurantInfo.name}
        </p>

        {tableNumber && (
          <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#E87932]/35 bg-[#E87932]/14 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#E87932]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E87932]" />
            Table {tableNumber}
          </span>
        )}

        <h1
          id="welcome-modal-heading"
          className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-primary-theme sm:text-[26px]"
        >
          Welcome to Maison Savior
        </h1>
      </div>

      {/* Action Cards */}
      <div className="mt-6 grid grid-cols-1 gap-3">
        {/* Option 1: View Digital Menu */}
        <Link
          to="/menu"
          className="surface-card theme-transition group flex flex-col gap-3 rounded-2xl p-4 hover:border-[#E87932]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932] sm:flex-row sm:items-center sm:justify-between sm:p-5"
        >
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E87932]/14 text-[#E87932]">
              <BookOpen className="h-5 w-5" />
            </span>
            <h2 className="font-display text-[15px] font-bold tracking-tight text-primary-theme sm:text-base">
              View Digital Menu
            </h2>
          </div>

          <span className="btn-accent inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full px-4 text-xs font-bold uppercase tracking-wider">
            <span>Explore Menu</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </Link>

        {/* Option 2: Give Feedback */}
        <button
          type="button"
          onClick={onOpenFeedback}
          className="surface-card theme-transition group flex w-full cursor-pointer flex-col gap-3 rounded-2xl p-4 text-left hover:border-[#E87932]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932] sm:flex-row sm:items-center sm:justify-between sm:p-5"
        >
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E87932]/14 text-[#E87932]">
              <Star className="h-5 w-5" />
            </span>
            <h2 className="font-display text-[15px] font-bold tracking-tight text-primary-theme sm:text-base">
              Give Feedback
            </h2>
          </div>

          <span className="theme-transition inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#E87932]/40 bg-[#E87932]/12 px-4 text-xs font-bold uppercase tracking-wider text-[#E87932] group-hover:bg-[#E87932] group-hover:text-white">
            <span>Share Feedback</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </button>

        {/* Option 3: Get 10% Off to Sign Up */}
        <button
          type="button"
          onClick={onOpenSubscribe}
          className="surface-card theme-transition group flex w-full cursor-pointer flex-col gap-3 rounded-2xl p-4 text-left hover:border-[#E87932]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932] sm:flex-row sm:items-center sm:justify-between sm:p-5"
        >
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E87932]/14 text-[#E87932]">
              <Gift className="h-5 w-5" />
            </span>
            <h2 className="font-display text-[15px] font-bold tracking-tight text-primary-theme sm:text-base">
              Get 10% Off to Sign Up
            </h2>
          </div>

          <span className="theme-transition inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#E87932]/40 bg-[#E87932]/12 px-4 text-xs font-bold uppercase tracking-wider text-[#E87932] group-hover:bg-[#E87932] group-hover:text-white">
            <span>Sign Up</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </button>
      </div>

      {/* Subtle Footer Link */}
      <div className="mt-4 text-center">
        <Link
          to="/"
          className="text-xs font-medium text-secondary-theme transition-colors hover:text-[#E87932]"
        >
          Visit main website
        </Link>
      </div>
    </div>
  )
}
