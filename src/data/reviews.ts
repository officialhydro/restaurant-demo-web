export interface DemoReview {
  id: string
  name: string
  rating: number
  date: string
  tag: string
  comment: string
}

/**
 * Fictional demonstration testimonials created for showcasing the layout.
 * These are NOT genuine Google reviews.
 */
export const demoReviews: DemoReview[] = [
  {
    id: 'rev-1',
    name: 'Ritwik Chatterjee',
    rating: 5,
    date: 'Sample review · 2 weeks ago',
    tag: 'Dine-in',
    comment:
      'Tried the Kolkata Chicken Biryani and garlic butter naan with friends. Portions were generous, food came out piping hot, and the staff made us feel right at home.',
  },
  {
    id: 'rev-2',
    name: 'Ananya Banerjee',
    rating: 5,
    date: 'Sample review · 1 month ago',
    tag: 'Family Dinner',
    comment:
      'Clean, calm interiors with zero pretension. The Paneer Butter Masala, chilli chicken dry, and mango lassi were big hits with everyone at our table.',
  },
  {
    id: 'rev-3',
    name: 'Souvik Mondal',
    rating: 4,
    date: 'Sample review · 1 month ago',
    tag: 'Lunch',
    comment:
      'Scanning the QR menu on our table was super smooth and fast. Prices are fair for Salt Lake and the Chinese Combo is great value on weekday afternoons.',
  },
  {
    id: 'rev-4',
    name: 'Priyanka Sen',
    rating: 5,
    date: 'Sample review · 2 months ago',
    tag: 'Weekend Meal',
    comment:
      'Comfortable seating, warm lighting, and really consistent food. The dark choco lava cake and iced cold coffee are our usual way to wrap up dinner.',
  },
]
