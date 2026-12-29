import {
  Clock,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react'
import { CallButton } from '../components/CallButton'
import { MapSection } from '../components/MapSection'
import { SeoHead } from '../components/SeoHead'
import { SocialIcon } from '../components/SocialIcon'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { getWhatsAppUrl, restaurantInfo } from '../data/restaurant'

export function Contact() {
  return (
    <>
      <SeoHead
        title="Contact Us | Maison Savior Kolkata"
        description="Get in touch with Maison Savior (demo restaurant in Salt Lake, Kolkata). Phone, WhatsApp, email, opening hours, and directions."
      />

      <main className="mx-auto max-w-7xl px-4 pt-5 pb-6 sm:px-6 sm:pt-7 lg:px-8">
        {/* Header */}
        <section className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E87932]">
            Get in Touch
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-primary-theme sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-secondary-theme">
            Have a question about our menu, dietary options, or visiting hours? Reach out by phone,
            WhatsApp, or email — we are always happy to help.
          </p>
        </section>

        {/* Clear Demonstration Notice */}
        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#E87932]/30 bg-[#E87932]/10 p-3.5 text-sm text-primary-theme">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E87932]" />
          <p>
            <strong className="font-semibold">Demonstration details:</strong> Maison Savior is a
            fictional restaurant showcase. The phone number, WhatsApp number, email address, and
            Salt Lake, Kolkata location shown on this page are sample demo details and do not belong
            to a real business.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Phone */}
          <div className="surface-card theme-transition flex flex-col rounded-2xl p-5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E87932]/14 text-[#E87932]">
              <Phone className="h-5 w-5" />
            </span>
            <h2 className="mt-3.5 font-display text-base font-bold text-primary-theme">Phone (Demo)</h2>
            <a
              href={restaurantInfo.phoneHref}
              className="mt-1 text-sm font-medium text-secondary-theme transition-colors hover:text-[#E87932]"
            >
              {restaurantInfo.phoneDisplay}
            </a>
            <div className="mt-auto pt-4">
              <CallButton label="Call Now" variant="outline" size="sm" className="w-full" />
            </div>
          </div>

          {/* WhatsApp */}
          <div className="surface-card theme-transition flex flex-col rounded-2xl p-5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E87932]/14 text-[#E87932]">
              <MessageCircle className="h-5 w-5" />
            </span>
            <h2 className="mt-3.5 font-display text-base font-bold text-primary-theme">
              WhatsApp (Demo)
            </h2>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 text-sm font-medium text-secondary-theme transition-colors hover:text-[#E87932]"
            >
              {restaurantInfo.whatsappDisplay}
            </a>
            <div className="mt-auto pt-4">
              <WhatsAppButton label="Chat on WhatsApp" variant="primary" size="sm" className="w-full" />
            </div>
          </div>

          {/* Email */}
          <div className="surface-card theme-transition flex flex-col rounded-2xl p-5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E87932]/14 text-[#E87932]">
              <Mail className="h-5 w-5" />
            </span>
            <h2 className="mt-3.5 font-display text-base font-bold text-primary-theme">Email (Demo)</h2>
            <a
              href={`mailto:${restaurantInfo.email}`}
              className="mt-1 break-all text-sm font-medium text-secondary-theme transition-colors hover:text-[#E87932]"
            >
              {restaurantInfo.email}
            </a>
            <div className="mt-auto pt-4">
              <a
                href={`mailto:${restaurantInfo.email}`}
                className="theme-transition inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-full border border-subtle surface-card text-xs font-medium text-primary-theme hover:border-[#E87932]/60 hover:text-[#E87932]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Send Email</span>
              </a>
            </div>
          </div>

          {/* Hours */}
          <div className="surface-card theme-transition flex flex-col rounded-2xl p-5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E87932]/14 text-[#E87932]">
              <Clock className="h-5 w-5" />
            </span>
            <h2 className="mt-3.5 font-display text-base font-bold text-primary-theme">Opening Hours</h2>
            <div className="mt-1 space-y-0.5 text-sm text-secondary-theme">
              <p>{restaurantInfo.hours.weekdays}</p>
              <p>{restaurantInfo.hours.weekends}</p>
            </div>
            <div className="mt-auto pt-4">
              <a
                href={restaurantInfo.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-transition inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-full border border-subtle surface-card text-xs font-medium text-primary-theme hover:border-[#E87932]/60 hover:text-[#E87932]"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </section>

        {/* Map & Address */}
        <section className="mt-6">
          <MapSection />
        </section>

        {/* Social Links & Location Summary */}
        <section className="surface-card theme-transition mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl p-5 sm:p-6 md:flex-row md:items-center">
          <div className="flex items-start gap-3">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#E87932]" />
            <div>
              <h2 className="font-display text-lg font-bold text-primary-theme">
                Follow Maison Savior (Demo Social Links)
              </h2>
              <p className="mt-1 text-sm text-secondary-theme">
                Connect with us for seasonal dishes, new combos, and kitchen updates.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {restaurantInfo.social.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-transition inline-flex items-center gap-2 rounded-full border border-subtle bg-[var(--glass-highlight)] px-4 py-2.5 text-sm font-medium text-primary-theme hover:border-[#E87932]/50 hover:text-[#E87932]"
              >
                <SocialIcon name={s.name} className="h-5 w-5" />
                <span>{s.name}</span>
              </a>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}
