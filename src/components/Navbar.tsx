import { Clock, MapPin, Menu, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { restaurantInfo } from '../data/restaurant'
import { Logo } from './Logo'
import { SocialIcon } from './SocialIcon'
import { ThemeToggle } from './ThemeToggle'
import { WhatsAppButton } from './WhatsAppButton'

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'About Us' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar() {
  const location = useLocation()
  const [openForPath, setOpenForPath] = useState<string | null>(null)
  const mobileOpen = openForPath === location.pathname
  const closeMenu = () => setOpenForPath(null)
  const toggleMenu = () =>
    setOpenForPath((prev) => (prev === location.pathname ? null : location.pathname))

  useEffect(() => {
    if (!mobileOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenForPath(null)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [mobileOpen])

  const isHome = location.pathname === '/'

  return (
    <>
      {isHome && (
        <div className="theme-transition border-b border-subtle surface-secondary text-xs text-secondary-theme">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#E87932]" />
                <span>{restaurantInfo.address.short} (Demo)</span>
              </span>
              <span className="hidden items-center gap-1.5 sm:inline-flex">
                <Clock className="h-3.5 w-3.5 text-[#E87932]" />
                <span>{restaurantInfo.hours.summary}</span>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href={restaurantInfo.phoneHref}
                className="inline-flex items-center gap-1.5 font-medium text-primary-theme transition-colors hover:text-[#E87932]"
              >
                <Phone className="h-3.5 w-3.5 text-[#E87932]" />
                <span>{restaurantInfo.phoneDisplay}</span>
              </a>
              <div className="hidden items-center gap-2 border-l border-subtle pl-3 sm:flex">
                {restaurantInfo.social.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.name} (demo link)`}
                    className="rounded-md p-1 text-secondary-theme transition-colors hover:text-[#E87932]"
                  >
                    <SocialIcon name={s.name} className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <nav
            aria-label="Primary navigation"
            className="glass-bar theme-transition flex h-16 items-center justify-between gap-3 rounded-2xl px-4 sm:px-5"
          >
            {/* Left: Logo */}
            <Logo onClick={closeMenu} />

            {/* Center: Desktop Links */}
            <div className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `theme-transition rounded-full px-4 py-2 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932] ${
                      isActive
                        ? 'bg-[#E87932] text-white shadow-sm'
                        : 'text-secondary-theme hover:bg-[var(--glass-highlight)] hover:text-primary-theme'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>

            {/* Right: Theme Toggle + WhatsApp (Desktop) */}
            <div className="hidden items-center gap-2.5 md:flex">
              <ThemeToggle />
              <WhatsAppButton label="WhatsApp" size="md" />
            </div>

            {/* Right: Theme Toggle + Hamburger (Mobile) */}
            <div className="flex items-center gap-2 md:hidden">
              <ThemeToggle />
              <button
                type="button"
                onClick={toggleMenu}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-panel"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="theme-transition inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-subtle bg-[var(--glass-highlight)] text-primary-theme hover:border-[#E87932]/50 hover:text-[#E87932] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932]"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>

          {/* Mobile Drawer Panel */}
          {mobileOpen && (
            <div
              id="mobile-nav-panel"
              className="glass-panel animate-fade-up mt-2 overflow-hidden rounded-2xl p-3 md:hidden"
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.end}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `theme-transition flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium ${
                        isActive
                          ? 'bg-[#E87932] text-white'
                          : 'text-primary-theme hover:bg-[var(--glass-highlight)]'
                      }`
                    }
                  >
                    <span>{link.label}</span>
                  </NavLink>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-subtle pt-3">
                <WhatsAppButton label="WhatsApp" size="md" className="w-full" />
                <a
                  href={restaurantInfo.phoneHref}
                  className="theme-transition inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-subtle bg-[var(--glass-highlight)] px-4 text-sm font-medium text-primary-theme hover:border-[#E87932]/50 hover:text-[#E87932]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Us</span>
                </a>
              </div>
              <p className="mt-3 px-2 text-center text-[11px] text-secondary-theme">
                {restaurantInfo.hours.summary} · {restaurantInfo.address.short}
              </p>
            </div>
          )}
        </div>
      </header>
    </>
  )
}
