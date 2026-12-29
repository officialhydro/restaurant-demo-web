import { Search, SearchX, X } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CallButton } from '../components/CallButton'
import { FoodCard } from '../components/FoodCard'
import { type ActiveCategoryFilter, MenuCategoryNav } from '../components/MenuCategoryNav'
import { SeoHead } from '../components/SeoHead'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { menuCategories, type MenuCategoryId, menuItems } from '../data/menuItems'
import { restaurantInfo } from '../data/restaurant'

function isValidCategory(value: string | null): value is MenuCategoryId {
  return menuCategories.some((cat) => cat.id === value)
}

export function Menu() {
  const [searchParams, setSearchParams] = useSearchParams()
  const paramCategory = searchParams.get('category')
  const activeCategory: ActiveCategoryFilter = isValidCategory(paramCategory)
    ? paramCategory
    : 'all'
  const [searchQuery, setSearchQuery] = useState('')
  const resultsTopRef = useRef<HTMLDivElement>(null)

  const counts = useMemo(() => {
    const map: Record<ActiveCategoryFilter, number> = {
      all: menuItems.length,
      starters: 0,
      'main-course': 0,
      'indian-breads': 0,
      'rice-biryani': 0,
      chinese: 0,
      combos: 0,
      desserts: 0,
      beverages: 0,
    }
    for (const item of menuItems) {
      map[item.category] += 1
    }
    return map
  }, [])

  const trimmedQuery = searchQuery.trim().toLowerCase()

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory
      if (!matchesCategory) return false
      if (!trimmedQuery) return true
      return (
        item.name.toLowerCase().includes(trimmedQuery) ||
        item.description.toLowerCase().includes(trimmedQuery)
      )
    })
  }, [activeCategory, trimmedQuery])

  const handleSelectCategory = (category: ActiveCategoryFilter) => {
    const next = new URLSearchParams(searchParams)
    if (category === 'all') {
      next.delete('category')
    } else {
      next.set('category', category)
    }
    setSearchParams(next, { replace: true })
    if (resultsTopRef.current) {
      const y = resultsTopRef.current.getBoundingClientRect().top + window.scrollY - 110
      if (window.scrollY > y) {
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
      }
    }
  }

  const handleClearSearch = () => setSearchQuery('')
  const handleResetFilters = () => {
    setSearchQuery('')
    handleSelectCategory('all')
  }

  const groupedCategories = useMemo(() => {
    if (activeCategory !== 'all' || trimmedQuery) return null
    return menuCategories.map((cat) => ({
      ...cat,
      items: menuItems.filter((item) => item.category === cat.id),
    }))
  }, [activeCategory, trimmedQuery])

  const selectedCategoryMeta =
    activeCategory === 'all'
      ? null
      : menuCategories.find((cat) => cat.id === activeCategory) ?? null

  return (
    <>
      <SeoHead
        title="Digital Menu (60 Items) | Maison Savior Kolkata"
        description="Browse the complete 60-item digital QR menu of Maison Savior in Kolkata across Starters, Main Course, Indian Breads, Rice & Biryani, Chinese, Combos, Desserts, and Beverages."
      />

      <main className="mx-auto max-w-7xl px-4 pt-4 pb-6 sm:px-6 sm:pt-5 lg:px-8">
        <h1 className="sr-only">Our Menu — Maison Savior</h1>
        {/* Compact Search Bar */}
        <div className="relative w-full sm:max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-secondary-theme"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dishes or ingredients..."
            aria-label="Search menu items by name or description"
            className="theme-transition h-11 w-full rounded-full border border-subtle surface-card pr-10 pl-11 text-sm text-primary-theme placeholder:text-secondary-theme/80 focus:border-[#E87932] focus:outline-none focus:ring-2 focus:ring-[#E87932]/25"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={handleClearSearch}
              aria-label="Clear search"
              className="absolute top-1/2 right-2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-secondary-theme transition-colors hover:bg-[var(--glass-highlight)] hover:text-primary-theme"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Sticky Category Filter Bar */}
        <div ref={resultsTopRef} className="sticky top-[74px] z-30 mt-3 -mx-4 px-4 py-1.5 sm:mx-0 sm:px-0">
          <div className="glass-bar rounded-2xl p-1.5 sm:rounded-3xl xl:rounded-full">
            <MenuCategoryNav
              categories={menuCategories}
              activeCategory={activeCategory}
              onSelect={handleSelectCategory}
              counts={counts}
            />
          </div>
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 ? (
          <section className="surface-card mt-6 flex flex-col items-center justify-center rounded-3xl px-6 py-14 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E87932]/14 text-[#E87932]">
              <SearchX className="h-6 w-6" />
            </span>
            <h2 className="mt-4 font-display text-xl font-bold text-primary-theme sm:text-2xl">
              No matching dishes found
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-secondary-theme">
              We couldn’t find anything matching “{searchQuery.trim()}”
              {selectedCategoryMeta ? ` in ${selectedCategoryMeta.label}` : ''}. Try another dish
              name or explore all categories.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="btn-accent cursor-pointer rounded-full px-5 py-2 text-sm font-semibold"
                >
                  Clear Search
                </button>
              )}
              <button
                type="button"
                onClick={handleResetFilters}
                className="theme-transition cursor-pointer rounded-full border border-subtle surface-card px-5 py-2 text-sm font-medium text-primary-theme hover:border-[#E87932]/50 hover:text-[#E87932]"
              >
                Show All 60 Items
              </button>
            </div>
          </section>
        ) : groupedCategories ? (
          /* Grouped All Categories View */
          <div className="mt-5 space-y-8">
            {groupedCategories.map((cat) => (
              <section key={cat.id} id={`category-${cat.id}`} className="scroll-mt-32">
                <div className="mb-3.5 flex flex-col items-start justify-between gap-1.5 border-b border-subtle pb-2.5 sm:flex-row sm:items-end">
                  <div>
                    <h2 className="font-display text-xl font-bold text-primary-theme sm:text-2xl">
                      {cat.label}
                    </h2>
                    <p className="mt-0.5 text-xs text-secondary-theme sm:text-sm">{cat.description}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-subtle px-2.5 py-0.5 text-[11px] font-semibold text-secondary-theme">
                    {cat.items.length} items
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
                  {cat.items.map((item) => (
                    <FoodCard key={item.id} item={item} compactMobile />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          /* Filtered Category or Search Results View */
          <section className="mt-5 animate-fade-up">
            <div className="mb-3.5 flex flex-col items-start justify-between gap-1.5 border-b border-subtle pb-2.5 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-display text-xl font-bold text-primary-theme sm:text-2xl">
                  {selectedCategoryMeta ? selectedCategoryMeta.label : 'Search Results'}
                </h2>
                <p className="mt-0.5 text-xs text-secondary-theme sm:text-sm">
                  {trimmedQuery
                    ? `Matches for “${searchQuery.trim()}” across ${
                        selectedCategoryMeta ? selectedCategoryMeta.label : 'all categories'
                      }.`
                    : selectedCategoryMeta?.description}
                </p>
              </div>
              {(trimmedQuery || activeCategory !== 'all') && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="cursor-pointer text-xs font-semibold text-[#E87932] hover:underline"
                >
                  View all categories
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
              {filteredItems.map((item) => (
                <FoodCard key={item.id} item={item} compactMobile />
              ))}
            </div>
          </section>
        )}

        {/* Bottom Contact Strip */}
        <section className="surface-card theme-transition mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl p-5 sm:p-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-display text-lg font-bold text-primary-theme sm:text-xl">
              Have a question about a dish?
            </h2>
            <p className="mt-1 text-sm text-secondary-theme">
              Ask about spice levels, vegetarian options, or today’s specials. Demo contact:{' '}
              {restaurantInfo.phoneDisplay}.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <WhatsAppButton label="WhatsApp Us" variant="primary" size="md" />
            <CallButton label="Call Restaurant" variant="outline" size="md" />
          </div>
        </section>
      </main>
    </>
  )
}
