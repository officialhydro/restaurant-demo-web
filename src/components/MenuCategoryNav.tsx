import { useEffect, useRef } from 'react'
import type { MenuCategory, MenuCategoryId } from '../data/menuItems'

export type ActiveCategoryFilter = 'all' | MenuCategoryId

interface MenuCategoryNavProps {
  categories: MenuCategory[]
  activeCategory: ActiveCategoryFilter
  onSelect: (category: ActiveCategoryFilter) => void
  counts: Record<ActiveCategoryFilter, number>
}

export function MenuCategoryNav({
  categories,
  activeCategory,
  onSelect,
  counts,
}: MenuCategoryNavProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = scrollRef.current
    if (!container) return
    const activeBtn = container.querySelector<HTMLButtonElement>('[data-active="true"]')
    if (activeBtn && container.scrollWidth > container.clientWidth) {
      activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    }
  }, [activeCategory])

  return (
    <div
      ref={scrollRef}
      role="tablist"
      aria-label="Menu categories"
      className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5 lg:flex-wrap lg:justify-center lg:gap-1.5 lg:overflow-visible xl:flex-nowrap xl:justify-between"
    >
      <button
        type="button"
        role="tab"
        aria-selected={activeCategory === 'all'}
        data-active={activeCategory === 'all'}
        onClick={() => onSelect('all')}
        className={`theme-transition inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932] xl:px-3.5 ${
          activeCategory === 'all'
            ? 'border-[#E87932] bg-[#E87932] text-white shadow-sm'
            : 'border-subtle surface-card text-secondary-theme hover:border-[#E87932]/40 hover:text-primary-theme'
        }`}
      >
        <span>All</span>
        <span
          className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none ${
            activeCategory === 'all'
              ? 'bg-white/20 text-white'
              : 'bg-[var(--glass-highlight)] text-secondary-theme'
          }`}
        >
          {counts.all}
        </span>
      </button>

      {categories.map((cat) => {
        const isActive = activeCategory === cat.id
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            data-active={isActive}
            onClick={() => onSelect(cat.id)}
            className={`theme-transition inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932] xl:px-3.5 ${
              isActive
                ? 'border-[#E87932] bg-[#E87932] text-white shadow-sm'
                : 'border-subtle surface-card text-secondary-theme hover:border-[#E87932]/40 hover:text-primary-theme'
            }`}
          >
            <span>{cat.label}</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none ${
                isActive
                  ? 'bg-white/20 text-white'
                  : 'bg-[var(--glass-highlight)] text-secondary-theme'
              }`}
            >
              {counts[cat.id]}
            </span>
          </button>
        )
      })}
    </div>
  )
}
