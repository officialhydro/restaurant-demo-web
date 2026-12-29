import { Calendar, Check, CheckCircle2, Copy, Gift, Phone, User } from 'lucide-react'
import { type FormEvent, useState } from 'react'

interface SubscriberData {
  name: string
  phone: string
  birthdate: string
}

const DEMO_COUPON_CODE = 'WELCOME10'

export function SubscribeBanner() {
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
    <section
      aria-labelledby="subscribe-banner-heading"
      className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-12 lg:px-8"
    >
      <div className="surface-card theme-transition relative overflow-hidden rounded-[24px] p-5 sm:rounded-[28px] sm:p-7 lg:p-8">
        {/* Subtle warm ambient accent glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#E87932]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-[#E87932]/10 blur-3xl"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E87932]/30 bg-[#E87932]/12 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E87932]">
              <Gift className="h-3.5 w-3.5" />
              10% Off Offer
            </span>
            <h2
              id="subscribe-banner-heading"
              className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-primary-theme sm:text-3xl"
            >
              Get <span className="text-[#E87932]">10% Off</span> When You Sign Up
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary-theme">
              Subscribe with your name, phone number, and birthday to receive 10% off on your visit
              plus special birthday treats.
            </p>
          </div>

          {/* Right Form or Success State */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="animate-fade-up rounded-2xl border border-[#E87932]/30 bg-[#E87932]/[0.08] p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#E87932]" />
                    <div>
                      <h3 className="font-display text-lg font-bold text-primary-theme">
                        You’re in, {submitted.name.split(' ')[0]}!
                      </h3>
                      <p className="mt-0.5 text-sm text-secondary-theme">
                        Use code below to claim your 10% discount. (Demo submission stored locally
                        only.)
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="btn-accent inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-4 text-xs font-bold uppercase tracking-wider"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copied' : DEMO_COUPON_CODE}</span>
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-subtle pt-3 text-xs text-secondary-theme">
                  <span>
                    Phone: {submitted.phone} · DOB: {submitted.birthdate}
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
              <form onSubmit={handleSubmit} noValidate className="space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="subscribe-name"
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
                        id="subscribe-name"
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
                      htmlFor="subscribe-phone"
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
                        id="subscribe-phone"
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
                      htmlFor="subscribe-birthdate"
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
                        id="subscribe-birthdate"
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
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-rose-500">
                    {error}
                  </p>
                )}

                <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[11px] text-secondary-theme">
                    Demo offer form — details stay on this device only.
                  </p>
                  <button
                    type="submit"
                    className="btn-accent inline-flex h-11 w-full shrink-0 cursor-pointer items-center justify-center rounded-full px-7 text-sm font-bold sm:w-auto"
                  >
                    Subscribe
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
