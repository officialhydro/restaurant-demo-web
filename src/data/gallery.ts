import chefPlatingImg from '../assets/images/chef-plating.jpg'
import heroSpreadImg from '../assets/images/hero-spread.jpg'
import { INTERIOR_IMAGES } from './restaurant'

export type GalleryCategory = 'All' | 'Food' | 'Interior' | 'Kitchen' | 'Desserts & Drinks'

export interface GalleryItem {
  id: string
  title: string
  category: Exclude<GalleryCategory, 'All'>
  caption: string
  image: string
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-01',
    title: 'Signature Dinner Spread',
    category: 'Food',
    caption: 'Biryani, tandoor skewers, butter paneer, wok noodles, and flaky garlic naan fresh from our kitchen.',
    image: heroSpreadImg,
  },
  {
    id: 'gal-02',
    title: 'Main Dining Room',
    category: 'Interior',
    caption: 'Warm wood tables and calm ambient lighting designed for unhurried meals with friends and family.',
    image: INTERIOR_IMAGES.diningMain,
  },
  {
    id: 'gal-03',
    title: 'Plating in the Kitchen',
    category: 'Kitchen',
    caption: 'Every dish is finished fresh to order by our kitchen team before it reaches your table.',
    image: chefPlatingImg,
  },
  {
    id: 'gal-04',
    title: 'Cozy Corner Seating',
    category: 'Interior',
    caption: 'Comfortable neighborhood seating suitable for casual weekday lunches and weekend gatherings.',
    image: INTERIOR_IMAGES.diningWarm,
  },
  {
    id: 'gal-05',
    title: 'Char-Grilled Skewers',
    category: 'Food',
    caption: 'Smoky marinated starters brushed with spiced oil and served hot off the grill.',
    image: 'https://www.themealdb.com/images/media/meals/04axct1763793018.jpg',
  },
  {
    id: 'gal-06',
    title: 'Evening Ambience',
    category: 'Interior',
    caption: 'Soft pendant glow sets an easygoing mood as the restaurant fills up for dinner service.',
    image: INTERIOR_IMAGES.diningEvening,
  },
  {
    id: 'gal-07',
    title: 'Indo-Chinese Wok Favorites',
    category: 'Food',
    caption: 'High-heat wok-tossed plates packed with crisp vegetables, garlic, and aromatic sauces.',
    image: 'https://www.themealdb.com/images/media/meals/rg9ze01763479093.jpg',
  },
  {
    id: 'gal-08',
    title: 'Chef’s Curry Pot',
    category: 'Kitchen',
    caption: 'Slow-simmered gravies built from roasted whole spices, ripe tomatoes, and fresh herbs.',
    image: 'https://www.themealdb.com/images/media/meals/9ya6o71780262651.jpg',
  },
  {
    id: 'gal-09',
    title: 'Warm Baked Sweet Treat',
    category: 'Desserts & Drinks',
    caption: 'Rich chocolate desserts plated warm for an indulgent finish to your meal.',
    image: 'https://www.themealdb.com/images/media/meals/yypvst1511386427.jpg',
  },
  {
    id: 'gal-10',
    title: 'Casual Group Tables',
    category: 'Interior',
    caption: 'Spacious table layouts welcoming families, office lunches, and celebrations.',
    image: INTERIOR_IMAGES.diningBooths,
  },
  {
    id: 'gal-11',
    title: 'Crispy Starter Platter',
    category: 'Food',
    caption: 'Golden bite-sized plates meant to be passed around the table with dipping sauces.',
    image: 'https://www.themealdb.com/images/media/meals/4hzyvq1763792564.jpg',
  },
  {
    id: 'gal-12',
    title: 'Refreshing Citrus Cooler',
    category: 'Desserts & Drinks',
    caption: 'Bright fruit-forward coolers shaken fresh to balance bold Indian and Asian spices.',
    image: 'https://www.thecocktaildb.com/images/media/drink/wfqmgm1630406820.jpg',
  },
]
