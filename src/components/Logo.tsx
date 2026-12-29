import { UtensilsCrossed } from 'lucide-react'
import { Link } from 'react-router-dom'

interface LogoProps {
  compact?: boolean
  onClick?: () => void
}

export function Logo({ compact = false, onClick }: LogoProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="group inline-flex items-center gap-2.5 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932] rounded-xl"
      aria-label="Maison Savior Home"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E87932] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
        <UtensilsCrossed className="h-[18px] w-[18px]" strokeWidth={2.2} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-tight text-primary-theme ${
            compact ? 'text-[15px]' : 'text-[16px] sm:text-[17px]'
          }`}
        >
          Maison Savior
        </span>
        {!compact && (
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-secondary-theme">
            Kolkata
          </span>
        )}
      </span>
    </Link>
  )
}
