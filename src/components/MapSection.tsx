import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { restaurantInfo } from '../data/restaurant'

interface MapSectionProps {
  compact?: boolean
}

export function MapSection({ compact = false }: MapSectionProps) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Info Card */}
      <div className="surface-card theme-transition flex flex-col justify-between rounded-2xl p-5 sm:rounded-[24px] sm:p-6 lg:col-span-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E87932]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#E87932]">
            <MapPin className="h-3.5 w-3.5" />
            Demo Location
          </span>
          <h3 className="mt-3 font-display text-xl font-bold text-primary-theme sm:text-2xl">
            {compact ? 'Find Us in Salt Lake' : 'Maison Savior, Kolkata'}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-secondary-theme">
            {restaurantInfo.maps.note} This address and map preview illustrate how diners find a
            local restaurant in one tap.
          </p>

          <div className="mt-4 space-y-3 border-t border-subtle pt-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E87932]" />
              <div>
                <p className="font-semibold text-primary-theme">{restaurantInfo.address.line1}</p>
                <p className="text-secondary-theme">
                  {restaurantInfo.address.line2}, {restaurantInfo.address.line3}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E87932]" />
              <div>
                <p className="font-semibold text-primary-theme">Opening Hours</p>
                <p className="text-secondary-theme">{restaurantInfo.hours.weekdays}</p>
                <p className="text-secondary-theme">{restaurantInfo.hours.weekends}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E87932]" />
              <div>
                <p className="font-semibold text-primary-theme">Phone (Demo)</p>
                <a
                  href={restaurantInfo.phoneHref}
                  className="text-secondary-theme transition-colors hover:text-[#E87932]"
                >
                  {restaurantInfo.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <a
            href={restaurantInfo.maps.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold"
          >
            <Navigation className="h-4 w-4" />
            <span>Get Directions</span>
          </a>
        </div>
      </div>

      {/* Embedded Map */}
      <div className="surface-card theme-transition relative min-h-[280px] overflow-hidden rounded-2xl sm:rounded-[24px] lg:col-span-7 lg:min-h-[340px]">
        <iframe
          title="Maison Savior fictional demo location map in Salt Lake, Kolkata"
          src={restaurantInfo.maps.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full min-h-[280px] w-full border-0 lg:min-h-[340px]"
          allowFullScreen
        />
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 sm:right-auto">
          <div className="glass-hero-panel inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium text-white">
            <span className="h-2 w-2 rounded-full bg-[#E87932]" />
            <span>Demo Map · Salt Lake, Kolkata (Fictional Location)</span>
          </div>
        </div>
      </div>
    </div>
  )
}
