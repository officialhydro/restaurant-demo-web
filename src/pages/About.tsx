import { ArrowRight, ChefHat, HeartHandshake, Leaf, Utensils } from 'lucide-react'
import { Link } from 'react-router-dom'
import chefPlatingImg from '../assets/images/chef-plating.jpg'
import { SeoHead } from '../components/SeoHead'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { INTERIOR_IMAGES } from '../data/restaurant'

const pillars = [
  {
    title: 'Fresh Ingredients',
    description:
      'Vegetables, dairy, meats, and aromatic whole spices are sourced fresh so every curry, kebab, and stir-fry stays bright and flavorful.',
    icon: Leaf,
  },
  {
    title: 'Consistent Quality',
    description:
      'From slow-simmered dal makhani to high-heat wok noodles, our kitchen keeps recipes balanced and portions generous every day.',
    icon: Utensils,
  },
  {
    title: 'Friendly Service',
    description:
      'Our team keeps dining easygoing and attentive — whether you stop by for a quick solo lunch or a lively weekend family dinner.',
    icon: HeartHandshake,
  },
]

export function About() {
  return (
    <>
      <SeoHead
        title="About Us | Maison Savior Kolkata"
        description="Learn the story behind Maison Savior, our food philosophy, commitment to fresh ingredients, and casual welcoming dining space in Salt Lake, Kolkata."
      />

      <main className="pb-6">
        {/* Page Hero */}
        <section className="px-3 pt-3 sm:px-6">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[24px] border border-subtle shadow-xl">
            <div className="relative min-h-[260px] sm:min-h-[320px]">
              <img
                src={INTERIOR_IMAGES.diningWarm}
                alt="Inside Maison Savior casual multi-cuisine restaurant"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/35" />
              <div className="relative z-10 flex min-h-[260px] flex-col justify-end p-5 sm:min-h-[320px] sm:p-8 lg:p-10">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-md">
                  Maison Savior · Salt Lake, Kolkata
                </span>
                <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Our Story
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-200 sm:text-base">
                  A modern neighborhood restaurant built around honest cooking, generous plates, and
                  warm conversations over good food.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction & Food Philosophy */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E87932]">
                Who We Are
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold leading-tight text-primary-theme sm:text-3xl">
                Built for everyday dining and shared memories.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-secondary-theme sm:text-[15px]">
                Maison Savior is a fictional casual multi-cuisine restaurant in Salt Lake, Kolkata,
                created to feel like the kind of local spot everyone keeps in their regular
                rotation. Our menu brings together comforting North Indian curries, classic Kolkata
                biryani, freshly baked tandoor breads, and smoky Indo-Chinese favorites.
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-secondary-theme sm:text-[15px]">
                We believe a great meal does not need formal dining rules or complicated menus. Just
                thoughtful preparation, clean modern interiors, fair pricing in INR, and welcoming
                service from the moment you sit down.
              </p>
            </div>

            <div className="surface-card theme-transition rounded-2xl p-5 sm:rounded-[24px] sm:p-6 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E87932]">
                Our Food Philosophy
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-primary-theme sm:text-2xl">
                Familiar flavors, cooked fresh every time.
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-secondary-theme">
                <li className="flex gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#E87932]" />
                  <span>
                    <strong className="font-semibold text-primary-theme">Prep from scratch:</strong>{' '}
                    Marinades, spice blends, and simmering gravies are prepared in small batches so
                    every dish tastes lively and well-balanced.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#E87932]" />
                  <span>
                    <strong className="font-semibold text-primary-theme">
                      Ingredient honesty:
                    </strong>{' '}
                    Crisp daily vegetables, fragrant aged basmati rice, and quality proteins anchor
                    both our vegetarian and non-vegetarian plates.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#E87932]" />
                  <span>
                    <strong className="font-semibold text-primary-theme">
                      Something for every table:
                    </strong>{' '}
                    With 60 approachable items and value combos, mixed groups always find dishes
                    everyone genuinely enjoys.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Chef & Kitchen Section */}
        <section className="theme-transition border-y border-subtle surface-secondary py-10 sm:py-12">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
            <div className="overflow-hidden rounded-[24px] border border-subtle shadow-lg lg:col-span-6">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--img-placeholder)]">
                <img
                  src={chefPlatingImg}
                  alt="Chef plating a freshly grilled chicken dish in the Maison Savior kitchen"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E87932]/12 px-3 py-1 text-xs font-semibold text-[#E87932]">
                <ChefHat className="h-3.5 w-3.5" />
                Inside Our Kitchen
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-primary-theme sm:text-3xl">
                Care goes into every plate before it leaves the pass.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-secondary-theme sm:text-[15px]">
                Our kitchen team runs separate prep stations for the tandoor, Indian curries, and
                high-heat Chinese woks so flavors stay distinct and orders reach your table piping
                hot. Clean workstations and consistent checks keep quality dependable on both quiet
                afternoons and busy weekends.
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  to="/menu"
                  className="btn-accent inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold"
                >
                  <span>Explore Our Menu</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <WhatsAppButton label="WhatsApp Us" variant="outline" size="md" />
              </div>
            </div>
          </div>
        </section>

        {/* Three Highlights */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="mb-6 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E87932]">
              What Matters Most
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-primary-theme sm:text-3xl">
              Three things we never compromise on
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="surface-card theme-transition rounded-2xl p-5 sm:p-6"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E87932]/14 text-[#E87932]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3.5 font-display text-lg font-bold text-primary-theme">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-secondary-theme">
                    {pillar.description}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Restaurant Interior Photos */}
        <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
          <div className="mb-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E87932]">
                Our Space
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-primary-theme sm:text-3xl">
                Warm, calm, and welcoming
              </h2>
            </div>
            <Link
              to="/gallery"
              className="theme-transition inline-flex h-10 items-center gap-2 rounded-full border border-subtle surface-card px-5 text-sm font-semibold text-primary-theme hover:border-[#E87932]/50 hover:text-[#E87932]"
            >
              <span>See Full Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="overflow-hidden rounded-[24px] border border-subtle bg-[var(--img-placeholder)]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={INTERIOR_IMAGES.diningBooths}
                  alt="Spacious restaurant tables for casual family dining"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="overflow-hidden rounded-[24px] border border-subtle bg-[var(--img-placeholder)]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={INTERIOR_IMAGES.diningEvening}
                  alt="Soft evening lighting inside Maison Savior"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
