import { BookOpen, Gift, Star } from 'lucide-react'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import heroSpreadImg from '../assets/images/hero-spread.jpg'
import { FeedbackModal } from '../components/FeedbackModal'
import { SeoHead } from '../components/SeoHead'
import { SubscribeModal } from '../components/SubscribeModal'
import { ThemeToggle } from '../components/ThemeToggle'
import { WelcomeModal } from '../components/WelcomeModal'

type WelcomeView = 'welcome' | 'feedback' | 'subscribe' | 'closed'

function sanitizeTableParam(raw: string | null): string | null {
  if (!raw) return null
  const cleaned = raw.trim().slice(0, 12)
  return cleaned.length > 0 ? cleaned : null
}

export function Welcome() {
  const [searchParams] = useSearchParams()
  const tableNumber = sanitizeTableParam(searchParams.get('table'))
  const [view, setView] = useState<WelcomeView>('welcome')

  return (
    <>
      <SeoHead
        title={
          tableNumber
            ? `Welcome Table ${tableNumber} | Maison Savior`
            : 'Welcome | Maison Savior Kolkata'
        }
        description="Welcome to Maison Savior. Browse our digital QR menu or share your dining experience."
      />

      <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 py-14 sm:px-6">
        {/* Background Image with Subtle Blur & Darkened Overlay */}
        <img
          src={heroSpreadImg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover blur-[6px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/58 backdrop-blur-[2px]"
        />

        {/* Top Bar with Theme Switch */}
        <div className="fixed inset-x-0 top-0 z-20 flex items-center justify-end p-4 sm:p-5">
          <ThemeToggle className="bg-black/35 text-white border-white/20 backdrop-blur-md hover:text-[#E87932]" />
        </div>

        {/* Active Modal */}
        <div className="relative z-10 flex w-full items-center justify-center">
          {view === 'welcome' && (
            <WelcomeModal
              tableNumber={tableNumber}
              onOpenFeedback={() => setView('feedback')}
              onOpenSubscribe={() => setView('subscribe')}
              onClose={() => setView('closed')}
            />
          )}

          {view === 'feedback' && (
            <FeedbackModal
              tableNumber={tableNumber}
              onBack={() => setView('welcome')}
              onClose={() => setView('closed')}
            />
          )}

          {view === 'subscribe' && (
            <SubscribeModal
              tableNumber={tableNumber}
              onBack={() => setView('welcome')}
              onClose={() => setView('closed')}
            />
          )}

          {view === 'closed' && (
            <div className="glass-panel animate-fade-up flex w-full max-w-sm flex-col items-center rounded-[28px] p-6 text-center shadow-2xl">
              <h1 className="font-display text-xl font-bold text-primary-theme">
                Maison Savior
              </h1>
              {tableNumber && (
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#E87932]">
                  Table {tableNumber}
                </p>
              )}
              <p className="mt-2 text-sm text-secondary-theme">
                Good Food. Great Moments. What would you like to do next?
              </p>
              <div className="mt-5 flex w-full flex-col gap-2.5">
                <Link
                  to="/menu"
                  className="btn-accent inline-flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Explore Digital Menu</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setView('feedback')}
                  className="theme-transition inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-subtle surface-card text-sm font-semibold text-primary-theme hover:border-[#E87932]/50 hover:text-[#E87932]"
                >
                  <Star className="h-4 w-4 text-[#E87932]" />
                  <span>Share Feedback</span>
                </button>
                <button
                  type="button"
                  onClick={() => setView('subscribe')}
                  className="theme-transition inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-subtle surface-card text-sm font-semibold text-primary-theme hover:border-[#E87932]/50 hover:text-[#E87932]"
                >
                  <Gift className="h-4 w-4 text-[#E87932]" />
                  <span>Get 10% Off to Sign Up</span>
                </button>
                <button
                  type="button"
                  onClick={() => setView('welcome')}
                  className="cursor-pointer py-1.5 text-xs font-medium text-secondary-theme hover:text-[#E87932]"
                >
                  Reopen Welcome Screen
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
