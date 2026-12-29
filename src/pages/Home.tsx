import { ArrowRight, Navigation, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import heroSpreadImg from '../assets/images/hero-spread.jpg'
import { FoodCard } from '../components/FoodCard'
import { MapSection } from '../components/MapSection'
import { ReviewCarousel } from '../components/ReviewCarousel'
import { SeoHead } from '../components/SeoHead'
import { SubscribeBanner } from '../components/SubscribeBanner'
import { galleryItems } from '../data/gallery'
import { featuredDishes } from '../data/menuItems'
import { INTERIOR_IMAGES, restaurantInfo } from '../data/restaurant'
import { demoReviews } from '../data/reviews'

export function Home() {
  const previewGallery = galleryItems.slice(0, 6)

  return (
    <>
      <SeoHead
        title="Maison Savior | Casual Multi-Cuisine Restaurant in Kolkata"
        description="Good Food. Great Moments. Explore freshly prepared Indian, Chinese, and comfort dishes at Maison Savior, Salt Lake, Kolkata. Browse our 60-item digital QR menu."
      />

      <main>
        {/* Hero Section */}
        <section className="px-3 pt-3 sm:px-6">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[24px] border border-subtle shadow-2xl sm:rounded-[28px]">
            <div className="relative min-h-[420px] w-full sm:min-h-[470px] lg:min-h-[520px]">
              <img
                src={heroSpreadImg}
                alt="Maison Savior table spread featuring Kolkata chicken biryani, tandoori skewers, butter paneer, garlic naan, and noodles"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0C0C0C]/92 via-[#0C0C0C]/68 to-[#0C0C0C]/25" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/80 via-transparent to-[#0C0C0C]/30" />

              <div className="relative z-10 flex min-h-[420px] flex-col justify-between p-5 sm:min-h-[470px] sm:p-8 lg:min-h-[520px] lg:p-11">
                <div className="my-auto max-w-2xl animate-fade-up">
                  <h1 className="font-display text-3xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                    Good Food.
                    <br />
                    <span className="text-[#E87932]">Great Moments.</span>
                  </h1>

                  <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-zinc-200 sm:text-base lg:text-[17px]">
                    Discover delicious food, freshly prepared dishes and a welcoming atmosphere at
                    Maison Savior — your neighborhood multi-cuisine table in Salt Lake, Kolkata.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
                    <Link
                      to="/menu"
                      className="btn-accent inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold shadow-lg sm:h-12 sm:px-6 sm:text-[15px]"
                    >
                      <span>View Full Menu</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    <a
                      href={restaurantInfo.maps.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20 sm:h-12 sm:px-6 sm:text-[15px]"
                    >
                      <Navigation className="h-4 w-4 text-[#E87932]" />
                      <span>Get Directions</span>
                    </a>
                  </div>
                </div>

                {/* Compact Glass Restaurant Info Panel */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <div className="glass-hero-panel flex flex-wrap items-center gap-x-5 gap-y-2.5 rounded-2xl px-4 py-2.5 text-white sm:px-5 sm:py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E87932]/20 text-[#E87932]">
                        <Star className="h-4 w-4 fill-[#E87932]" />
                      </span>
                      <div>
                        <p className="text-sm font-bold leading-tight">
                          {restaurantInfo.demoRating.score}/{restaurantInfo.demoRating.outOf}{' '}
                          <span className="font-normal text-zinc-300">Rating</span>
                        </p>
                        <p className="text-[11px] text-zinc-300">
                          Demo Google rating (sample data)
                        </p>
                      </div>
                    </div>

                    <div className="hidden h-7 w-px bg-white/15 sm:block" />

                    <div>
                      <p className="text-sm font-bold leading-tight">
                        {restaurantInfo.demoRating.reviewCount} Reviews
                      </p>
                      <p className="text-[11px] text-zinc-300">Demo customer count</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Popular Dishes Section */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E87932]">
              Crowd Favorites
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-primary-theme sm:text-3xl">
              Popular Dishes
            </h2>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDishes.map((dish) => (
              <FoodCard key={dish.id} item={dish} />
            ))}
          </div>

          <div className="mt-6 text-center">
            <Link
              to="/menu"
              className="btn-accent inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold sm:w-auto"
            >
              <span>View Full Menu</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* 10% Off Sign-Up Banner */}
        <SubscribeBanner />

        {/* About Preview Section */}
        <section className="theme-transition border-y border-subtle surface-secondary py-10 sm:py-12">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
            <div className="overflow-hidden rounded-[24px] border border-subtle shadow-lg lg:col-span-6">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--img-placeholder)]">
                <img
                  src={INTERIOR_IMAGES.diningMain}
                  alt="Warm and welcoming dining interior at Maison Savior"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E87932]">
                A Little About Us
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold leading-tight text-primary-theme sm:text-3xl">
                Everyday comfort food, thoughtfully made.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-secondary-theme sm:text-[15px]">
                Maison Savior started with a simple idea: build a relaxed Kolkata neighborhood
                restaurant where familiar favorites taste consistently great. Whether you are
                craving fragrant Kolkata biryani, smoky tandoor starters, or wok-tossed noodles,
                every dish comes out hot and generously portioned.
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-secondary-theme sm:text-[15px]">
                No dress code, no fuss — just calm contemporary seating, transparent pricing, and a
                clean digital QR menu so browsing at your table feels effortless.
              </p>

              <div className="mt-5">
                <Link
                  to="/about"
                  className="btn-accent inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Preview Section */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E87932]">
              Inside Maison Savior
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-primary-theme sm:text-3xl">
              Food & Atmosphere
            </h2>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {previewGallery.map((photo) => (
              <Link
                key={photo.id}
                to="/gallery"
                className="group relative overflow-hidden rounded-2xl border border-subtle bg-[var(--img-placeholder)]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={photo.image}
                    alt={`${photo.title} — ${photo.category}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-3 sm:p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#E87932] sm:text-[11px]">
                    {photo.category}
                  </p>
                  <p className="mt-0.5 font-display text-xs font-semibold text-white sm:text-sm">
                    {photo.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-6 text-center">
            <Link
              to="/gallery"
              className="theme-transition inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-subtle surface-card px-6 text-sm font-semibold text-primary-theme hover:border-[#E87932]/50 hover:text-[#E87932] sm:w-auto"
            >
              <span>View Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Demo Reviews Section — Interactive Right-to-Left Carousel */}
        <section className="theme-transition overflow-x-clip border-y border-subtle surface-secondary py-10 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E87932]/30 bg-[#E87932]/12 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#E87932]">
                  Demo Testimonials · Sample Data
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-primary-theme sm:text-3xl">
                  Guest Reviews Preview
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-secondary-theme">
                  The rating and testimonials below are fictional demonstration entries showing how
                  Google reviews appear on a restaurant website — they are not genuine Google reviews.
                </p>
              </div>

              <div className="surface-card flex items-center gap-3.5 rounded-2xl px-4 py-3">
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-2xl font-extrabold text-primary-theme">
                      {restaurantInfo.demoRating.score}
                    </span>
                    <span className="text-xs font-medium text-secondary-theme">/5</span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-0.5 text-[#E87932]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-[#E87932]" />
                    ))}
                  </div>
                </div>
                <div className="h-9 w-px bg-[var(--border-subtle)]" />
                <div>
                  <p className="text-sm font-bold text-primary-theme">
                    {restaurantInfo.demoRating.reviewCount} reviews
                  </p>
                  <p className="text-[11px] text-secondary-theme">Fictional demo data</p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <ReviewCarousel reviews={demoReviews} />
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-12 lg:px-8">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E87932]">
              Visit Us
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-primary-theme sm:text-3xl">
              Location & Hours
            </h2>
          </div>

          <MapSection compact />
        </section>
      </main>
    </>
  )
}
