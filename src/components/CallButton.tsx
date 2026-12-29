import { Phone } from 'lucide-react'
import { restaurantInfo } from '../data/restaurant'

interface CallButtonProps {
  label?: string
  variant?: 'outline' | 'primary' | 'subtle' | 'icon'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function CallButton({
  label = 'Call Restaurant',
  variant = 'outline',
  size = 'md',
  className = '',
}: CallButtonProps) {
  const sizeStyles = {
    sm: 'h-9 px-3.5 text-xs gap-1.5',
    md: 'h-10 px-4 text-sm gap-2',
    lg: 'h-12 px-6 text-sm sm:text-base gap-2.5',
  }[size]

  const variantStyles = {
    primary: 'btn-accent font-semibold shadow-sm',
    outline:
      'border border-subtle surface-card text-primary-theme hover:border-[#E87932]/60 hover:text-[#E87932] font-medium',
    subtle:
      'bg-[var(--glass-highlight)] border border-subtle text-primary-theme hover:border-[#E87932]/50 hover:text-[#E87932] font-medium',
    icon: 'h-10 w-10 p-0 justify-center border border-subtle surface-card text-primary-theme hover:border-[#E87932]/60 hover:text-[#E87932]',
  }[variant]

  return (
    <a
      href={restaurantInfo.phoneHref}
      aria-label={`Call ${restaurantInfo.name} at ${restaurantInfo.phoneDisplay}`}
      className={`theme-transition inline-flex items-center justify-center rounded-full whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932] ${
        variant === 'icon' ? variantStyles : `${sizeStyles} ${variantStyles}`
      } ${className}`}
    >
      <Phone className={size === 'sm' ? 'h-3.5 w-3.5 shrink-0' : 'h-4 w-4 shrink-0'} />
      {variant !== 'icon' && <span>{label}</span>}
    </a>
  )
}
