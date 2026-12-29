import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { SeoHead } from '../components/SeoHead'
import { type GalleryCategory, galleryItems } from '../data/gallery'

const galleryCategories: GalleryCategory[] = [
  'All',
  'Food',
  'Interior',
  'Kitchen',
  'Desserts & Drinks',
]

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return galleryItems
    return galleryItems.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  const closeLightbox = useCallback(() => setLightboxIndex(null), [])

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null
      return (prev - 1 + filteredItems.length) % filteredItems.length
    })
  }, [filteredItems.length])

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null
      return (prev + 1) % filteredItems.length
    })
  }, [filteredItems.length])

  useEffect(() => {
    if (lightboxIndex === null) return
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [lightboxIndex, closeLightbox, showPrev, showNext])

  const handleCategoryChange = (cat: GalleryCategory) => {
    setActiveCategory(cat)
    setLightboxIndex(null)
  }

  const activePhoto = lightboxIndex !== null ? filteredItems[lightboxIndex] : null

  return (
    <>
      <SeoHead
        title="Gallery | Maison Savior Kolkata"
        description="Explore food dishes, desserts, refreshing coolers, restaurant interiors, and kitchen moments at Maison Savior in Salt Lake, Kolkata."
      />

      <main className="mx-auto max-w-7xl px-4 pt-5 pb-6 sm:px-6 sm:pt-7 lg:px-8">
        {/* Header */}
        <section className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E87932]">
            Visual Tour
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-primary-theme sm:text-4xl">
            Gallery
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-secondary-theme">
            A closer look at our freshly prepared dishes, warm dining room, kitchen craft, and
            desserts. Tap any photo to open full view.
          </p>
        </section>

        {/* Category Filter Pills */}
        <div className="no-scrollbar mt-5 flex items-center gap-2 overflow-x-auto pb-1">
          {galleryCategories.map((cat) => {
            const isActive = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`theme-transition shrink-0 cursor-pointer rounded-full border px-4 py-1.5 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932] ${
                  isActive
                    ? 'border-[#E87932] bg-[#E87932] text-white shadow-sm'
                    : 'border-subtle surface-card text-secondary-theme hover:border-[#E87932]/40 hover:text-primary-theme'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* Responsive Image Grid */}
        <section className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open ${item.title} in lightbox`}
              className="surface-card theme-transition group relative cursor-pointer overflow-hidden rounded-2xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--img-placeholder)]">
                <img
                  src={item.image}
                  alt={`${item.title} — ${item.category}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur-md transition-all duration-200 group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E87932]">
                    {item.category}
                  </p>
                  <p className="mt-0.5 font-display text-base font-semibold text-white">
                    {item.title}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </section>

        {/* Lightbox Modal */}
        {activePhoto && lightboxIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-3 backdrop-blur-md sm:p-6"
            onClick={closeLightbox}
          >
            {/* Top Controls */}
            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-6">
              <span className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Previous Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                showPrev()
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-[#E87932] sm:left-6 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                showNext()
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-[#E87932] sm:right-6 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Center Image & Caption */}
            <div
              className="flex max-h-[82vh] w-full max-w-4xl flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-h-[68vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
              />
              <div className="mt-4 max-w-2xl text-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E87932]">
                  {activePhoto.category}
                </p>
                <h2 className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                  {activePhoto.title}
                </h2>
                <p className="mt-1 text-sm text-zinc-300">{activePhoto.caption}</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  )
}
