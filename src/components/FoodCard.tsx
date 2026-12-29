import { useState } from 'react'
import type { MenuItem } from '../data/menuItems'
import { FALLBACK_FOOD_IMAGE, formatINR } from '../data/restaurant'

interface FoodCardProps {
  item: MenuItem
  compactMobile?: boolean
}

export function FoodCard({ item, compactMobile = false }: FoodCardProps) {
  const [imgSrc, setImgSrc] = useState(item.image)

  if (compactMobile) {
    return (
      <article className="surface-card theme-transition group flex h-full flex-row items-stretch overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-0.5 sm:flex-col">
        {/* Compact square thumbnail on mobile, 4:3 header image on tablet/desktop */}
        <div className="relative m-2.5 h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[var(--img-placeholder)] sm:m-0 sm:aspect-[4/3] sm:h-auto sm:w-full sm:rounded-none">
          <img
            src={imgSrc}
            alt={`${item.name} — ${item.isVeg ? 'vegetarian' : 'non-vegetarian'} dish at Maison Savior`}
            loading="lazy"
            decoding="async"
            onError={() => {
              if (imgSrc !== FALLBACK_FOOD_IMAGE) setImgSrc(FALLBACK_FOOD_IMAGE)
            }}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />

          {/* Top badges on tablet/desktop */}
          <div className="pointer-events-none absolute top-2.5 left-2.5 hidden flex-wrap items-center gap-1 sm:flex">
            {item.isCombo && (
              <span className="rounded-full bg-[#E87932] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                Combo
              </span>
            )}
            {item.badge && (
              <span className="rounded-full bg-black/65 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white backdrop-blur-md">
                {item.badge}
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex min-w-0 flex-1 flex-col justify-between py-2.5 pr-3 pl-0.5 sm:p-4">
          <div>
            {/* Inline badges on mobile only */}
            {(item.isCombo || item.badge) && (
              <div className="mb-1 flex flex-wrap items-center gap-1 sm:hidden">
                {item.isCombo && (
                  <span className="rounded-full bg-[#E87932] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                    Combo
                  </span>
                )}
                {item.badge && (
                  <span className="rounded-full border border-subtle bg-[var(--glass-highlight)] px-2 py-0.5 text-[9px] font-semibold text-secondary-theme">
                    {item.badge}
                  </span>
                )}
              </div>
            )}

            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-[15px] font-semibold leading-snug text-primary-theme sm:text-[16px]">
                {item.name}
              </h3>
              <span
                className="mt-0.5 shrink-0 font-display text-[14px] font-bold text-[#E87932] sm:text-[15px]"
                aria-label={`Price ${formatINR(item.price)}`}
              >
                {formatINR(item.price)}
              </span>
            </div>

            <p className="mt-1 line-clamp-2 text-[12px] leading-snug text-secondary-theme sm:mt-1.5 sm:text-[13px] sm:leading-relaxed">
              {item.description}
            </p>
          </div>

          <div className="mt-2 flex items-center gap-1.5 sm:mt-3">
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
      </article>
    )
  }

  return (
    <article className="surface-card theme-transition group flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-200 hover:-translate-y-0.5">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--img-placeholder)] sm:aspect-[4/3]">
        <img
          src={imgSrc}
          alt={`${item.name} — ${item.isVeg ? 'vegetarian' : 'non-vegetarian'} dish at Maison Savior`}
          loading="lazy"
          decoding="async"
          onError={() => {
            if (imgSrc !== FALLBACK_FOOD_IMAGE) setImgSrc(FALLBACK_FOOD_IMAGE)
          }}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        <div className="pointer-events-none absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5">
          {item.isCombo && (
            <span className="rounded-full bg-[#E87932] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
              Combo
            </span>
          )}
          {item.badge && (
            <span className="rounded-full bg-black/65 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white backdrop-blur-md">
              {item.badge}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-[15px] font-semibold leading-snug text-primary-theme sm:text-[16px]">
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
    </article>
  )
}
