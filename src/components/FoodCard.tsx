import { useState } from 'react'
import type { MenuItem } from '../data/menuItems'
import { FALLBACK_FOOD_IMAGE, formatINR } from '../data/restaurant'

interface FoodCardProps {
  item: MenuItem
  menuRow?: boolean
  onSelect?: (item: MenuItem) => void
}

export function FoodCard({ item, menuRow = false, onSelect }: FoodCardProps) {
  const [imgSrc, setImgSrc] = useState(item.image)

  // Compact horizontal card used on /menu: left image, larger name & veg/non-veg below, right price
  if (menuRow) {
    return (
      <button
        type="button"
        onClick={() => onSelect?.(item)}
        aria-label={`View details for ${item.name}, ${formatINR(item.price)}`}
        className="surface-card theme-transition group flex w-full cursor-pointer items-center gap-3.5 rounded-2xl p-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E87932]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932] sm:gap-4 sm:p-3.5"
      >
        {/* Left: Medium Dish Image */}
        <div className="relative h-[92px] w-[92px] shrink-0 overflow-hidden rounded-xl bg-[var(--img-placeholder)] sm:h-[104px] sm:w-[104px]">
          <img
            src={imgSrc}
            alt={item.name}
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={() => {
              if (imgSrc !== FALLBACK_FOOD_IMAGE) setImgSrc(FALLBACK_FOOD_IMAGE)
            }}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>

        {/* Center: Larger responsive name first, then Veg/Non-Veg below */}
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 font-display text-[18px] font-bold leading-snug text-primary-theme sm:text-[19px]">
            {item.name}
          </h3>

          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <span
              className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border ${
                item.isVeg ? 'border-emerald-500' : 'border-rose-500'
              }`}
              aria-hidden="true"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  item.isVeg ? 'bg-emerald-500' : 'bg-rose-500'
                }`}
              />
            </span>
            <span
              className={`text-[10px] font-semibold uppercase tracking-wider ${
                item.isVeg
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {item.isVeg ? 'Veg' : 'Non-Veg'}
            </span>
            {item.isCombo && (
              <span className="rounded-full bg-[#E87932] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                Combo
              </span>
            )}
          </div>
        </div>

        {/* Right: Price */}
        <span
          className="shrink-0 pr-1 font-display text-[16px] font-bold text-[#E87932] sm:pr-2 sm:text-[17px]"
          aria-hidden="true"
        >
          {formatINR(item.price)}
        </span>
      </button>
    )
  }

  // Standard card used on Home Popular Dishes (clickable to open Dish Detail Modal)
  return (
    <button
      type="button"
      onClick={() => onSelect?.(item)}
      aria-label={`View details for ${item.name}, ${formatINR(item.price)}`}
      className="surface-card theme-transition group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E87932]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--img-placeholder)] sm:aspect-[4/3]">
        <img
          src={imgSrc}
          alt={`${item.name} — ${item.isVeg ? 'veg' : 'non-veg'} dish at Maison Savior`}
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={() => {
            if (imgSrc !== FALLBACK_FOOD_IMAGE) setImgSrc(FALLBACK_FOOD_IMAGE)
          }}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {item.isCombo && (
          <div className="pointer-events-none absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5">
            <span className="rounded-full bg-[#E87932] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
              Combo
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-[16px] font-semibold leading-snug text-primary-theme sm:text-[17px]">
            {item.name}
          </h3>
          <span
            className="mt-0.5 shrink-0 font-display text-[15px] font-bold text-[#E87932]"
            aria-label={`Price ${formatINR(item.price)}`}
          >
            {formatINR(item.price)}
          </span>
        </div>

        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-secondary-theme">
          {item.description}
        </p>

        <div className="mt-auto flex items-center gap-1.5 pt-3">
          <span
            className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border ${
              item.isVeg ? 'border-emerald-500' : 'border-rose-500'
            }`}
            aria-hidden="true"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                item.isVeg ? 'bg-emerald-500' : 'bg-rose-500'
              }`}
            />
          </span>
          <span
            className={`text-[10px] font-semibold uppercase tracking-wider sm:text-[11px] ${
              item.isVeg
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-rose-600 dark:text-rose-400'
            }`}
          >
            {item.isVeg ? 'Veg' : 'Non-Veg'}
          </span>
        </div>
      </div>
    </button>
  )
}
