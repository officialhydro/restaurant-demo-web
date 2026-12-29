import { useEffect, useRef, useState } from 'react'
import type { DemoReview } from '../data/reviews'
import { ReviewCard } from './ReviewCard'

interface ReviewCarouselProps {
  reviews: DemoReview[]
}

/**
 * Infinite smooth right-to-left scrolling review carousel.
 * Supports mouse drag (PC), touch swipe (Android/iOS), hover pause, and seamless looping.
 */
export function ReviewCarousel({ reviews }: ReviewCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const isInteractingRef = useRef(false)
  const dragStartXRef = useRef(0)
  const dragStartScrollRef = useRef(0)
  const resumeTimerRef = useRef<number | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  // Duplicate list for seamless infinite loop
  const loopedReviews = [...reviews, ...reviews]

  useEffect(() => {
    const el = trackRef.current
    if (!el) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) return

    let rafId = 0
    let lastTime = performance.now()
    const speedPxPerSec = 42 // Smooth right-to-left drift

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      if (!isInteractingRef.current && el) {
        el.scrollLeft += speedPxPerSec * dt
        const halfWidth = el.scrollWidth / 2
        if (halfWidth > 0 && el.scrollLeft >= halfWidth) {
          el.scrollLeft -= halfWidth
        }
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    }
  }, [])

  const scheduleResume = (delayMs = 900) => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    resumeTimerRef.current = window.setTimeout(() => {
      isInteractingRef.current = false
    }, delayMs)
  }

  const normalizeScroll = () => {
    const el = trackRef.current
    if (!el) return
    const halfWidth = el.scrollWidth / 2
    if (halfWidth <= 0) return
    if (el.scrollLeft >= halfWidth) {
      el.scrollLeft -= halfWidth
    } else if (el.scrollLeft < 0) {
      el.scrollLeft += halfWidth
    }
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only handle primary button for mouse; always handle touch/pen
    if (e.pointerType === 'mouse' && e.button !== 0) return
    const el = trackRef.current
    if (!el) return
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    isInteractingRef.current = true
    setIsDragging(true)
    dragStartXRef.current = e.clientX
    dragStartScrollRef.current = el.scrollLeft
    el.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    const el = trackRef.current
    if (!el) return
    const dx = e.clientX - dragStartXRef.current
    el.scrollLeft = dragStartScrollRef.current - dx
    normalizeScroll()
  }

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    const el = trackRef.current
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId)
    }
    setIsDragging(false)
    scheduleResume(1000)
  }

  const handleMouseEnter = () => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current)
    isInteractingRef.current = true
  }

  const handleMouseLeave = () => {
    if (!isDragging) scheduleResume(300)
  }

  return (
    <div className="relative">
      {/* Subtle left & right edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[var(--bg-secondary)] to-transparent sm:w-12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-[var(--bg-secondary)] to-transparent sm:w-12"
      />

      <div
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUpOrCancel}
        onPointerCancel={handlePointerUpOrCancel}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onScroll={normalizeScroll}
        className={`no-scrollbar flex select-none gap-4 overflow-x-auto px-1 py-1 touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        aria-label="Customer demo reviews carousel"
      >
        {loopedReviews.map((review, index) => (
          <div
            key={`${review.id}-${index}`}
            className="w-[276px] shrink-0 sm:w-[320px] lg:w-[340px]"
          >
            <ReviewCard review={review} />
          </div>
        ))}
      </div>
    </div>
  )
}
