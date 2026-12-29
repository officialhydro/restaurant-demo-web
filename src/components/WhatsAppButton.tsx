import { MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '../data/restaurant'

interface WhatsAppButtonProps {
  label?: string
  message?: string
  variant?: 'primary' | 'outline' | 'subtle' | 'icon'
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function WhatsAppButton({
  label = 'WhatsApp',
  message,
  variant = 'primary',
  size = 'md',
  className = '',
}: WhatsAppButtonProps) {
  const href = getWhatsAppUrl(message)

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
      'bg-[#E87932]/12 text-[#E87932] border border-[#E87932]/25 hover:bg-[#E87932]/20 font-semibold',
    icon: 'h-10 w-10 p-0 justify-center btn-accent shadow-sm',
  }[variant]

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`theme-transition inline-flex items-center justify-center rounded-full whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932] ${
        variant === 'icon' ? variantStyles : `${sizeStyles} ${variantStyles}`
      } ${className}`}
    >
      <MessageCircle className={size === 'sm' ? 'h-3.5 w-3.5 shrink-0' : 'h-4 w-4 shrink-0'} />
      {variant !== 'icon' && <span>{label}</span>}
    </a>
  )
}
