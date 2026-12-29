export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Maison Savior, I would like to know more about your restaurant.'

/**
 * Centralized Google Review URL configuration.
 * Leave empty ('') until you replace it with this restaurant's own genuine Google review URL.
 * Never place another business's Google review link here.
 */
export const GOOGLE_REVIEW_URL =
  'https://search.google.com/local/writereview?placeid=ChIJU_Czgtqf-DkR3R9i5Nv0wy0'

export const RATING_LABELS: Record<number, string> = {
  1: 'Poor',
  2: 'Fair',
  3: 'Average',
  4: 'Good',
  5: 'Excellent',
}

export function buildFeedbackWhatsAppUrl(rating?: number | null, tableNumber?: string | null): string {
  const tablePart = tableNumber ? ` (Table ${tableNumber})` : ''
  const message =
    rating && rating >= 1 && rating <= 5
      ? `Hello Maison Savior, I visited your restaurant${tablePart} and gave my experience ${rating} out of 5 stars. I would like to share some feedback with the manager.`
      : `Hello Maison Savior, I recently visited your restaurant${tablePart} and would like to share some feedback with the manager.`
  return getWhatsAppUrl(message)
}

export const restaurantInfo = {
  name: 'Maison Savior',
  tagline: 'Good Food. Great Moments.',
  type: 'Casual Multi-Cuisine Restaurant',
  shortDescription:
    'A welcoming neighborhood restaurant in Salt Lake, Kolkata serving freshly prepared Indian, Indo-Chinese, and everyday comfort dishes.',
  address: {
    line1: 'Maison Savior Demo Restaurant',
    line2: 'Sector V, Salt Lake, Kolkata',
    line3: 'West Bengal 700091, India',
    short: 'Salt Lake, Kolkata, West Bengal',
    full: 'Maison Savior Demo Restaurant, Sector V, Salt Lake, Kolkata, West Bengal 700091, India',
  },
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  whatsappNumber: '919876543210',
  whatsappDisplay: '+91 98765 43210',
  email: 'hello@maisonsavior.example',
  hours: {
    summary: 'Daily: 11:30 AM – 11:00 PM',
    weekdays: 'Mon – Fri: 11:30 AM – 10:30 PM',
    weekends: 'Sat – Sun: 11:30 AM – 11:00 PM',
  },
  demoRating: {
    score: '4.8',
    outOf: '5',
    reviewCount: '620+',
    label: 'Demo rating · Sample data',
  },
  maps: {
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Maison+Savior+Demo+Restaurant+Salt+Lake+Kolkata',
    embedUrl:
      'https://maps.google.com/maps?q=Salt%20Lake%20Sector%20V%20Kolkata%20West%20Bengal%20India&t=&z=14&ie=UTF8&iwloc=&output=embed',
    note: 'Fictional demonstration location in Salt Lake, Kolkata.',
  },
  social: [
    { name: 'Instagram', handle: '@maisonsavior.demo', url: 'https://instagram.com' },
    { name: 'Facebook', handle: 'Maison Savior Demo', url: 'https://facebook.com' },
    { name: 'YouTube', handle: 'Maison Savior Kitchen', url: 'https://youtube.com' },
  ],
}

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(customMessage || DEFAULT_WHATSAPP_MESSAGE)
  return `https://wa.me/${restaurantInfo.whatsappNumber}?text=${message}`
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export const FALLBACK_FOOD_IMAGE =
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&h=600&q=80'

export const INTERIOR_IMAGES = {
  diningMain:
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&h=900&q=80',
  diningWarm:
    'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&h=800&q=80',
  diningBooths:
    'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&h=800&q=80',
  diningEvening:
    'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&h=800&q=80',
}
