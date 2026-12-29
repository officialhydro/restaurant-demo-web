import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { menuCategories } from '../data/menuItems'
import { restaurantInfo } from '../data/restaurant'
import { Logo } from './Logo'
import { SocialIcon } from './SocialIcon'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="theme-transition mt-10 border-t border-subtle surface-secondary pb-8">
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Logo />
            <p className="text-sm leading-relaxed text-secondary-theme">
              {restaurantInfo.shortDescription}
            </p>
            <div className="flex items-center gap-2 pt-1">
              {restaurantInfo.social.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.name} (demo link)`}
                  className="theme-transition inline-flex h-9 w-9 items-center justify-center rounded-full border border-subtle bg-[var(--glass-highlight)] text-secondary-theme hover:border-[#E87932]/50 hover:text-[#E87932]"
                >
                  <SocialIcon name={s.name} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary-theme">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'Digital Menu', to: '/menu' },
                { label: 'About Us', to: '/about' },
                { label: 'Photo Gallery', to: '/gallery' },
                { label: 'Contact & Directions', to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-secondary-theme transition-colors hover:text-[#E87932]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu Categories */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary-theme">
              Menu Categories
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm sm:grid-cols-1">
              {menuCategories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/menu?category=${cat.id}`}
                    className="text-secondary-theme transition-colors hover:text-[#E87932]"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-primary-theme">
              Visit & Contact
            </h3>
            <ul className="space-y-3 text-sm text-secondary-theme">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E87932]" />
                <span>
                  {restaurantInfo.address.line1}, {restaurantInfo.address.line2},{' '}
                  {restaurantInfo.address.line3}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#E87932]" />
                <a
                  href={restaurantInfo.phoneHref}
                  className="transition-colors hover:text-[#E87932]"
                >
                  {restaurantInfo.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#E87932]" />
                <a
                  href={`mailto:${restaurantInfo.email}`}
                  className="break-all transition-colors hover:text-[#E87932]"
                >
                  {restaurantInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E87932]" />
                <span>
                  {restaurantInfo.hours.weekdays}
                  <br />
                  {restaurantInfo.hours.weekends}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-subtle pt-5 pr-16 text-xs text-secondary-theme sm:flex-row sm:items-center sm:pr-0">
          <p>© {CURRENT_YEAR} Maison Savior. Good Food. Great Moments.</p>
          <p className="rounded-full border border-subtle px-3 py-1 text-[11px]">
            Demonstration website · Fictional Kolkata restaurant & sample data
          </p>
        </div>
      </div>
    </footer>
  )
}
