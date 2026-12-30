import { Layers, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { getDishPacks, type MenuItem } from '../data/menuItems'
import { FALLBACK_FOOD_IMAGE, formatINR } from '../data/restaurant'

interface DishDetailModalProps {
  item: MenuItem
  onClose: () => void
}

export function DishDetailModal({ item, onClose }: DishDetailModalProps) {
  const [imgSrc, setImgSrc] = useState(item.image)
  const packs = getDishPacks(item)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-detail-heading"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/72 p-3 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-panel animate-fade-up relative flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-[26px] shadow-2xl sm:max-w-lg"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dish details"
          className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/75 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Full Dish Photo */}
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[var(--img-placeholder)]">
          <img
            src={imgSrc}
            alt={item.name}
            onError={() => {
              if (imgSrc !== FALLBACK_FOOD_IMAGE) setImgSrc(FALLBACK_FOOD_IMAGE)
            }}
            className="h-full w-full object-cover"
          />
          {item.isCombo && (
            <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
              <span className="rounded-full bg-[#E87932] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                Combo
              </span>
            </div>
          )}
        </div>

        {/* Details Body */}
        <div className="overflow-y-auto p-5 sm:p-6">
          {/* Veg / Non-Veg */}
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border ${
                item.isVeg ? 'border-emerald-500' : 'border-rose-500'
              }`}
              aria-hidden="true"
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  item.isVeg ? 'bg-emerald-500' : 'bg-rose-500'
                }`}
              />
            </span>
            <span
              className={`text-[11px] font-semibold uppercase tracking-wider ${
                item.isVeg
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {item.isVeg ? 'Veg' : 'Non-Veg'}
            </span>
          </div>

          {/* Name & Base Price */}
          <div className="mt-2 flex items-start justify-between gap-3">
            <h2
              id="dish-detail-heading"
              className="font-display text-[22px] font-extrabold leading-tight text-primary-theme sm:text-2xl"
            >
              {item.name}
            </h2>
            <span className="shrink-0 font-display text-xl font-extrabold text-[#E87932] sm:text-2xl">
              {formatINR(item.price)}
            </span>
          </div>

          {/* Short Description */}
          <p className="mt-2.5 text-sm leading-relaxed text-secondary-theme">
            {item.description}
          </p>

          {/* Extra Packs & Combo Prices */}
          <div className="mt-5 border-t border-subtle pt-4">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary-theme">
              <Layers className="h-3.5 w-3.5 text-[#E87932]" />
              <span>Available Packs & Options</span>
            </div>

            <div className="mt-3 space-y-2">
              {packs.map((pack) => (
                <div
                  key={pack.label}
                  className="surface-card flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-primary-theme">{pack.label}</p>
                    <p className="truncate text-xs text-secondary-theme">{pack.detail}</p>
                  </div>
                  <span className="shrink-0 font-display text-sm font-bold text-[#E87932] sm:text-[15px]">
                    {formatINR(pack.price)}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-3 text-[11px] text-secondary-theme">
              Demo menu pricing · Browse-only digital menu
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
