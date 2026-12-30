import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef, useState } from 'react'
import type { MenuItem } from '../data/menuItems'
import { FoodCard } from './FoodCard'

interface PopularDishesCarouselProps {
  dishes: MenuItem[]
  onSelectDish: (dish: MenuItem) => void
}

/**
 * Responsive horizontal carousel supporting touch swipe (mobile),
 * mouse drag (desktop), and quick left/right scroll buttons.
 */
export function PopularDishesCarousel({
  dishes,
  onSelectDish,
}: PopularDishesCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef({
    active: false,
    startX: 0,
    startScroll: 0,
    moved: false,
  })
  const [isDragging, setIsDragging] = useState(false)

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only handle mouse drag manually; let touch devices use smooth native scroll
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    const el = trackRef.current
    if (!el) return
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: el.scrollLeft,
      moved: false,
    }
    setIsDragging(true)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || e.pointerType !== 'mouse') return
    const el = trackRef.current
    if (!el) return
    const dx = e.clientX - dragRef.current.startX
    if (Math.abs(dx) > 5) {
      dragRef.current.moved = true
    }
    el.scrollLeft = dragRef.current.startScroll - dx
  }

  const handlePointerUpOrCancel = () => {
    if (!dragRef.current.active) return
    dragRef.current.active = false
    setIsDragging(false)
    // Reset moved flag on next tick so click handler can ignore drag-releases
    window.setTimeout(() => {
      dragRef.current.moved = false
    }, 0)
  }

  const handleCardSelect = (dish: MenuItem) => {
    if (dragRef.current.moved) return
    onSelectDish(dish)
  }

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = trackRef.current
    if (!el) return
    const amount = Math.max(260, Math.round(el.clientWidth * 0.72))
    el.scrollBy({
      left: direction === 'right' ? amount : -amount,
      behavior: 'smooth',
    })
  }

  return (
    <div className="group/carousel relative">
      {/* Left Arrow (desktop/tablet) */}
      <button
        type="button"
        onClick={() => scrollByAmount('left')}
        aria-label="Scroll popular dishes left"
        className="glass-panel absolute top-1/2 -left-3 z-10 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-primary-theme transition-colors hover:border-[#E87932]/60 hover:text-[#E87932] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932] md:inline-flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Right Arrow (desktop/tablet) */}
      <button
        type="button"
        onClick={() => scrollByAmount('right')}
        aria-label="Scroll popular dishes right"
        className="glass-panel absolute top-1/2 -right-3 z-10 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-primary-theme transition-colors hover:border-[#E87932]/60 hover:text-[#E87932] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932] md:inline-flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Horizontal Track */}
      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUpOrCancel}
        onPointerLeave={handlePointerUpOrCancel}
        onPointerCancel={handlePointerUpOrCancel}
        aria-label="Popular dishes horizontal list"
        className={`no-scrollbar -mx-4 flex touch-pan-x select-none gap-3.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:gap-4 sm:px-0 ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {dishes.map((dish) => (
          <div
            key={dish.id}
            className="w-[248px] shrink-0 sm:w-[276px] lg:w-[296px]"
          >
            <FoodCard item={dish} onSelect={handleCardSelect} />
          </div>
        ))}
      </div>
    </div>
  )
}
