import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

interface ThemeToggleProps {
  className?: string
}

export function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`theme-transition inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-subtle text-primary-theme hover:border-[#E87932]/50 hover:text-[#E87932] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932] ${
        isDark ? 'bg-white/[0.05]' : 'bg-black/[0.04]'
      } ${className}`}
    >
      {isDark ? (
        <Sun className="h-[18px] w-[18px] transition-transform duration-200" />
      ) : (
        <Moon className="h-[18px] w-[18px] transition-transform duration-200" />
      )}
    </button>
  )
}
