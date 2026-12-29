import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Gift,
  Phone,
  User,
  X,
} from 'lucide-react'
import { type FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'

interface SubscribeModalProps {
  tableNumber: string | null
  onBack: () => void
  onClose: () => void
}

interface SubscriberData {
  name: string
  phone: string
  birthdate: string
}

const DEMO_COUPON_CODE = 'WELCOME10'

export function SubscribeModal({ tableNumber, onBack, onClose }: SubscribeModalProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [birthdate, setBirthdate] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState<SubscriberData | null>(null)
  const [copied, setCopied] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmedName = name.trim()
    const trimmedPhone = phone.trim()
    const digitsOnly = trimmedPhone.replace(/\D/g, '')

    if (trimmedName.length < 2) {
      setError('Please enter your full name.')
      return
    }
    if (digitsOnly.length < 10) {
      setError('Please enter a valid phone number (at least 10 digits).')
      return
    }
    if (!birthdate) {
      setError('Please select your date of birth.')
      return
    }

    setError(null)
    const entry: SubscriberData = {
      name: trimmedName,
      phone: trimmedPhone,
      birthdate,
    }
    try {
      window.localStorage.setItem('maison-savior-demo-subscriber', JSON.stringify(entry))
    } catch {
      // Ignore storage errors in restricted browsers
    }
    setSubmitted(entry)
  }

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(DEMO_COUPON_CODE)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const handleReset = () => {
    setSubmitted(null)
    setName('')
    setPhone('')
    setBirthdate('')
    setError(null)
    setCopied(false)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="subscribe-modal-heading"
      className="glass-panel animate-fade-up relative w-full max-w-md overflow-hidden rounded-[28px] p-5 shadow-2xl sm:max-w-lg sm:p-7"
    >
      {/* Top Bar: Back + Table Badge + Close */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to welcome screen"
          className="theme-transition inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-subtle bg-[var(--glass-highlight)] px-3 text-xs font-medium text-secondary-theme hover:border-[#E87932]/50 hover:text-primary-theme focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back</span>
        </button>

        {tableNumber && (
          <span className="rounded-full border border-[#E87932]/30 bg-[#E87932]/12 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#E87932]">
            Table {tableNumber}
          </span>
        )}

        <button
          type="button"
          onClick={onClose}
          aria-label="Close sign-up modal"
          className="theme-transition inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-subtle bg-[var(--glass-highlight)] text-secondary-theme hover:border-[#E87932]/50 hover:text-primary-theme focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E87932]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Heading */}
      <div className="mt-4 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E87932]/30 bg-[#E87932]/12 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E87932]">
          <Gift className="h-3.5 w-3.5" />
          10% Off Offer
        </span>
        <h2
          id="subscribe-modal-heading"
          className="mt-3 font-display text-2xl font-extrabold tracking-tight text-primary-theme sm:text-[26px]"
        >
          Get <span className="text-[#E87932]">10% Off</span> to Sign Up
        </h2>
        <p className="mt-1 text-sm text-secondary-theme">
          Fill in your details below to unlock your welcome discount.
        </p>
      </div>

      {submitted ? (
        <div className="animate-fade-up mt-5 rounded-2xl border border-[#E87932]/30 bg-[#E87932]/[0.08] p-5 text-center">
          <CheckCircle2 className="mx-auto h-9 w-9 text-[#E87932]" />
          <h3 className="mt-2.5 font-display text-lg font-bold text-primary-theme">
            You’re in, {submitted.name.split(' ')[0]}!
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-secondary-theme sm:text-sm">
            Use this demo code to claim 10% off on your visit.
          </p>

          <button
            type="button"
            onClick={handleCopyCode}
            className="btn-accent mt-4 inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-xs font-bold uppercase tracking-wider"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? 'Copied!' : DEMO_COUPON_CODE}</span>
          </button>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-subtle pt-3 text-[11px] text-secondary-theme">
            <span>
              {submitted.phone} · {submitted.birthdate}
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="cursor-pointer font-semibold text-[#E87932] hover:underline"
            >
              Subscribe again
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3">
          {/* Name */}
          <div>
            <label
              htmlFor="welcome-subscribe-name"
              className="mb-1 block text-xs font-medium text-secondary-theme"
            >
              Name
            </label>
            <div className="relative">
              <User
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-secondary-theme"
                aria-hidden="true"
              />
              <input
                id="welcome-subscribe-name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  if (error) setError(null)
                }}
                placeholder="Your name"
                className="theme-transition h-11 w-full rounded-xl border border-subtle bg-[var(--bg-main)] pr-3 pl-10 text-sm text-primary-theme placeholder:text-secondary-theme/70 focus:border-[#E87932] focus:outline-none focus:ring-2 focus:ring-[#E87932]/25"
              />
            </div>
          </div>

          {/* Phone Number */}
          <div>
            <label
              htmlFor="welcome-subscribe-phone"
              className="mb-1 block text-xs font-medium text-secondary-theme"
            >
              Phone Number
            </label>
            <div className="relative">
              <Phone
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-secondary-theme"
                aria-hidden="true"
              />
              <input
                id="welcome-subscribe-phone"
                type="tel"
                required
                autoComplete="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value)
                  if (error) setError(null)
                }}
                placeholder="+91 98765 43210"
                className="theme-transition h-11 w-full rounded-xl border border-subtle bg-[var(--bg-main)] pr-3 pl-10 text-sm text-primary-theme placeholder:text-secondary-theme/70 focus:border-[#E87932] focus:outline-none focus:ring-2 focus:ring-[#E87932]/25"
              />
            </div>
          </div>

          {/* Birthdate */}
          <div>
            <label
              htmlFor="welcome-subscribe-birthdate"
              className="mb-1 block text-xs font-medium text-secondary-theme"
            >
              Birthdate
            </label>
            <div className="relative">
              <Calendar
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-secondary-theme"
                aria-hidden="true"
              />
              <input
                id="welcome-subscribe-birthdate"
                type="date"
                required
                value={birthdate}
                onChange={(e) => {
                  setBirthdate(e.target.value)
                  if (error) setError(null)
                }}
                className="theme-transition h-11 w-full rounded-xl border border-subtle bg-[var(--bg-main)] pr-3 pl-10 text-sm text-primary-theme focus:border-[#E87932] focus:outline-none focus:ring-2 focus:ring-[#E87932]/25"
              />
            </div>
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-rose-500">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn-accent mt-1 inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-full px-6 text-sm font-bold uppercase tracking-wider shadow-sm"
          >
            Subscribe
          </button>

          <p className="text-center text-[11px] text-secondary-theme">
            Demo offer form — details stay on this device only.
          </p>
        </form>
      )}

      {/* Footer Return Links */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-subtle pt-4 text-xs">
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer font-medium text-secondary-theme transition-colors hover:text-[#E87932]"
        >
          ← Return to Welcome
        </button>
        <Link
          to="/menu"
          className="inline-flex items-center gap-1.5 font-semibold text-[#E87932] hover:underline"
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>View Digital Menu</span>
        </Link>
      </div>
    </div>
  )
}
