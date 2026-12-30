export type MenuCategoryId =
  | 'starters'
  | 'main-course'
  | 'indian-breads'
  | 'rice-biryani'
  | 'chinese'
  | 'combos'
  | 'desserts'
  | 'beverages'

export interface MenuCategory {
  id: MenuCategoryId
  label: string
  shortLabel: string
  description: string
  expectedCount: number
}

export interface DishPackOption {
  label: string
  detail: string
  price: number
}

export interface MenuItem {
  id: string
  name: string
  category: MenuCategoryId
  price: number
  isVeg: boolean
  description: string
  image: string
  badge?: 'Bestseller' | 'Chef Special'
  isCombo?: boolean
  featured?: boolean
  packs?: DishPackOption[]
}

function roundToNine(value: number): number {
  const rounded = Math.round(value / 10) * 10 - 1
  return Math.max(29, rounded)
}

export function getDishPacks(item: MenuItem): DishPackOption[] {
  if (item.packs && item.packs.length > 0) return item.packs

  const p = item.price
  switch (item.category) {
    case 'starters':
      return [
        { label: '2 Pieces', detail: 'Light tasting pack', price: roundToNine(p * 0.6) },
        { label: '4 Pieces', detail: 'Regular sharing pack', price: p },
        {
          label: 'Combo Pack',
          detail: '4 pcs + mint dip & soft drink',
          price: roundToNine(p + 90),
        },
      ]
    case 'indian-breads':
      return [
        { label: '1 Piece', detail: 'Fresh from the tandoor', price: p },
        { label: '2 Pieces', detail: 'Best for one meal', price: roundToNine(p * 2 * 0.92) },
        { label: '4 Pieces', detail: 'Family basket', price: roundToNine(p * 4 * 0.85) },
      ]
    case 'main-course':
      return [
        { label: 'Half Portion', detail: 'Serves 1', price: roundToNine(p * 0.65) },
        { label: 'Full Portion', detail: 'Serves 2', price: p },
        {
          label: 'Combo Meal',
          detail: 'Curry + 2 butter naan & raita',
          price: roundToNine(p + 100),
        },
      ]
    case 'rice-biryani':
      return [
        { label: 'Regular Pack', detail: 'Serves 1', price: p },
        { label: 'Large Pack', detail: 'Serves 2 generously', price: roundToNine(p * 1.75) },
        {
          label: 'Combo Meal',
          detail: 'With cool raita & fresh lime soda',
          price: roundToNine(p + 80),
        },
      ]
    case 'chinese':
      return [
        { label: 'Regular Pack', detail: 'Serves 1', price: p },
        { label: 'Large Pack', detail: 'Serves 2', price: roundToNine(p * 1.7) },
        {
          label: 'Combo Pack',
          detail: 'With 2 veg spring rolls & drink',
          price: roundToNine(p + 110),
        },
      ]
    case 'combos':
      return [
        { label: 'Single Combo', detail: 'Ideal for 1 person', price: p },
        { label: 'Duo Pack', detail: 'Serves 2 comfortably', price: roundToNine(p * 1.85) },
        {
          label: 'Family Pack',
          detail: 'Serves 4 with extra sides',
          price: roundToNine(p * 3.2),
        },
      ]
    case 'desserts':
      return [
        { label: '1 Piece', detail: 'Single serving', price: p },
        { label: '2 Pieces', detail: 'Pack of 2', price: roundToNine(p * 1.85) },
        { label: '4 Pieces', detail: 'Celebration box', price: roundToNine(p * 3.4) },
      ]
    case 'beverages':
      return [
        { label: 'Regular Glass', detail: '300 ml chilled', price: p },
        { label: 'Large Glass', detail: '450 ml', price: roundToNine(p * 1.35) },
        { label: 'Pack of 2', detail: 'Two regular drinks', price: roundToNine(p * 1.8) },
      ]
  }
}

export const menuCategories: MenuCategory[] = [
  {
    id: 'starters',
    label: 'Starters',
    shortLabel: 'Starters',
    description: 'Freshly grilled kebabs, crispy snacks, and table favorites to kick things off.',
    expectedCount: 8,
  },
  {
    id: 'main-course',
    label: 'Main Course',
    shortLabel: 'Mains',
    description: 'Slow-simmered Indian curries, rich gravies, and hearty signature plates.',
    expectedCount: 10,
  },
  {
    id: 'indian-breads',
    label: 'Indian Breads',
    shortLabel: 'Breads',
    description: 'Warm, blistered naans, flaky parathas, and rotis straight from the tandoor.',
    expectedCount: 6,
  },
  {
    id: 'rice-biryani',
    label: 'Rice & Biryani',
    shortLabel: 'Biryani',
    description: 'Fragrant Kolkata-style biryanis, aromatic pulaos, and steamed basmati rice.',
    expectedCount: 8,
  },
  {
    id: 'chinese',
    label: 'Chinese',
    shortLabel: 'Chinese',
    description: 'Smoky wok-tossed noodles, fried rice, and Kolkata-loved Indo-Chinese classics.',
    expectedCount: 8,
  },
  {
    id: 'combos',
    label: 'Combos',
    shortLabel: 'Combos',
    description: 'Value-packed meal pairings curated for solo lunches, dinners, and group feasts.',
    expectedCount: 8,
  },
  {
    id: 'desserts',
    label: 'Desserts',
    shortLabel: 'Desserts',
    description: 'Warm Indian sweets, molten chocolate classics, and chilled scoops to finish.',
    expectedCount: 6,
  },
  {
    id: 'beverages',
    label: 'Beverages',
    shortLabel: 'Drinks',
    description: 'Spiced chai, fresh fruit lassis, sparkling coolers, and thick café shakes.',
    expectedCount: 6,
  },
]

export const menuItems: MenuItem[] = [
  // STARTERS (8)
  {
    id: 'st-01',
    name: 'Crispy Paneer Tikka',
    category: 'starters',
    price: 249,
    isVeg: true,
    description: 'Char-grilled cottage cheese cubes marinated in hung curd, Kashmiri chilli, and toasted spices.',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&h=600&q=80',
    badge: 'Bestseller',
    featured: true,
  },
  {
    id: 'st-02',
    name: 'Chicken Malai Kebab',
    category: 'starters',
    price: 299,
    isVeg: false,
    description: 'Juicy boneless chicken skewers coated in cream, cheese, green cardamom, and mild garlic.',
    image: 'https://www.themealdb.com/images/media/meals/3um6il1763794322.jpg',
    badge: 'Chef Special',
  },
  {
    id: 'st-03',
    name: 'Crispy Chilli Baby Corn',
    category: 'starters',
    price: 219,
    isVeg: true,
    description: 'Golden baby corn tossed with crunchy bell peppers, garlic, and sweet-spicy soy glaze.',
    image: 'https://www.themealdb.com/images/media/meals/k1if4d1782589892.jpg',
  },
  {
    id: 'st-04',
    name: 'Tandoori Chicken Half',
    category: 'starters',
    price: 329,
    isVeg: false,
    description: 'Bone-in chicken marinated overnight and roasted in our clay tandoor with mint chutney.',
    image: 'https://www.themealdb.com/images/media/meals/qptpvt1487339892.jpg',
    badge: 'Bestseller',
  },
  {
    id: 'st-05',
    name: 'Classic Veg Spring Rolls',
    category: 'starters',
    price: 199,
    isVeg: true,
    description: 'Thin crisp rolls stuffed with seasoned cabbage, carrots, glass noodles, and spring onion.',
    image: 'https://www.themealdb.com/images/media/meals/grhn401765687086.jpg',
  },
  {
    id: 'st-06',
    name: 'Pepper Chicken Wings',
    category: 'starters',
    price: 279,
    isVeg: false,
    description: 'Six crispy fried chicken wings glazed in cracked black pepper, honey, and toasted sesame.',
    image: 'https://www.themealdb.com/images/media/meals/feh9k21784665694.jpg',
  },
  {
    id: 'st-07',
    name: 'Golden Masala Fries',
    category: 'starters',
    price: 159,
    isVeg: true,
    description: 'Double-fried skin-on potato fries dusted with tangy house chaat spice and served with dip.',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&h=600&q=80',
  },
  {
    id: 'st-08',
    name: 'Garlic Butter Prawns',
    category: 'starters',
    price: 389,
    isVeg: false,
    description: 'Succulent prawns pan-seared in herb garlic butter, chilli flakes, and a squeeze of fresh lime.',
    image: 'https://www.themealdb.com/images/media/meals/u2lhqb1763331899.jpg',
    badge: 'Chef Special',
  },

  // MAIN COURSE (10)
  {
    id: 'mc-01',
    name: 'Paneer Butter Masala',
    category: 'main-course',
    price: 269,
    isVeg: true,
    description: 'Soft paneer simmered in a velvety tomato-cashew gravy finished with butter and kasuri methi.',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&h=600&q=80',
    badge: 'Bestseller',
    featured: true,
  },
  {
    id: 'mc-02',
    name: 'Classic Butter Chicken',
    category: 'main-course',
    price: 319,
    isVeg: false,
    description: 'Smoky tandoor chicken folded into a smooth, lightly spiced tomato and cream makhani sauce.',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&h=600&q=80',
    badge: 'Bestseller',
    featured: true,
  },
  {
    id: 'mc-03',
    name: 'Kadhai Paneer',
    category: 'main-course',
    price: 259,
    isVeg: true,
    description: 'Cottage cheese cubes tossed with green peas, capsicum, and freshly pounded coriander seeds.',
    image: 'https://www.themealdb.com/images/media/meals/xxpqsy1511452222.jpg',
  },
  {
    id: 'mc-04',
    name: 'Chicken Tikka Masala',
    category: 'main-course',
    price: 329,
    isVeg: false,
    description: 'Char-roasted chicken chunks cooked in a bold onion-tomato masala with warm aromatic spices.',
    image: 'https://www.themealdb.com/images/media/meals/wyxwsp1486979827.jpg',
    badge: 'Chef Special',
  },
  {
    id: 'mc-05',
    name: 'Dal Makhani',
    category: 'main-course',
    price: 229,
    isVeg: true,
    description: 'Whole black lentils slow-cooked overnight with tomato purée, fresh cream, and cultured butter.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&h=600&q=80',
  },
  {
    id: 'mc-06',
    name: 'Mutton Rogan Josh',
    category: 'main-course',
    price: 419,
    isVeg: false,
    description: 'Tender slow-braised lamb simmered in a fragrant Kashmiri gravy of ginger, fennel, and saffron.',
    image: 'https://www.themealdb.com/images/media/meals/vvstvq1487342592.jpg',
    badge: 'Chef Special',
  },
  {
    id: 'mc-07',
    name: 'Palak Paneer',
    category: 'main-course',
    price: 249,
    isVeg: true,
    description: 'Freshly pureed spinach tempered with garlic and cumin, paired with soft cottage cheese cubes.',
    image: 'https://www.themealdb.com/images/media/meals/urtpqw1487341253.jpg',
  },
  {
    id: 'mc-08',
    name: 'Grilled Chicken Steak',
    category: 'main-course',
    price: 349,
    isVeg: false,
    description: 'Tender grilled chicken served with seasonal vegetables and our savory house pepper sauce.',
    image: 'https://www.themealdb.com/images/media/meals/prjve31763486864.jpg',
    badge: 'Chef Special',
  },
  {
    id: 'mc-09',
    name: 'Mix Veg Lababdar',
    category: 'main-course',
    price: 239,
    isVeg: true,
    description: 'Seasonal garden vegetables cooked in a gently spiced, creamy onion-tomato house gravy.',
    image: 'https://www.themealdb.com/images/media/meals/wuxrtu1483564410.jpg',
  },
  {
    id: 'mc-10',
    name: 'Fish Curry Homestyle',
    category: 'main-course',
    price: 339,
    isVeg: false,
    description: 'Bengali-inspired fish fillets simmered with tender potatoes, turmeric, and green chillies.',
    image: 'https://www.themealdb.com/images/media/meals/r7mcjm1780261264.jpg',
  },

  // INDIAN BREADS (6)
  {
    id: 'br-01',
    name: 'Butter Naan',
    category: 'indian-breads',
    price: 59,
    isVeg: true,
    description: 'Soft, pillowy leavened flatbread baked in the tandoor and brushed generously with butter.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&h=600&q=80',
    badge: 'Bestseller',
  },
  {
    id: 'br-02',
    name: 'Garlic Butter Naan',
    category: 'indian-breads',
    price: 79,
    isVeg: true,
    description: 'Warm tandoor naan topped with roasted minced garlic, fresh coriander, and melted butter.',
    image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&w=800&h=600&q=80',
    badge: 'Bestseller',
  },
  {
    id: 'br-03',
    name: 'Tandoori Roti',
    category: 'indian-breads',
    price: 39,
    isVeg: true,
    description: 'Crisp-edged whole wheat roti baked against the hot clay walls of the tandoor.',
    image: 'https://www.themealdb.com/images/media/meals/mp9z0i1782238092.jpg',
  },
  {
    id: 'br-04',
    name: 'Cheese Chilli Naan',
    category: 'indian-breads',
    price: 119,
    isVeg: true,
    description: 'Stuffed with melted mozzarella, green chilli, and herbs for a rich, gooey pull.',
    image: 'https://www.themealdb.com/images/media/meals/ymk7gt1783803106.jpg',
  },
  {
    id: 'br-05',
    name: 'Lachha Paratha',
    category: 'indian-breads',
    price: 69,
    isVeg: true,
    description: 'Flaky, multi-layered whole wheat flatbread finished with a light brush of desi ghee.',
    image: 'https://www.themealdb.com/images/media/meals/iydbwy1763816111.jpg',
  },
  {
    id: 'br-06',
    name: 'Masala Kulcha',
    category: 'indian-breads',
    price: 89,
    isVeg: true,
    description: 'Soft flatbread stuffed with spiced potato, onion, and fresh mint leaves.',
    image: 'https://www.themealdb.com/images/media/meals/se5vhk1764114880.jpg',
  },

  // RICE & BIRYANI (8)
  {
    id: 'rb-01',
    name: 'Kolkata Chicken Biryani',
    category: 'rice-biryani',
    price: 279,
    isVeg: false,
    description: 'Long-grain saffron rice layered with tender chicken, golden potato, boiled egg, and gentle kewra.',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&h=600&q=80',
    badge: 'Bestseller',
    featured: true,
  },
  {
    id: 'rb-02',
    name: 'Royal Mutton Biryani',
    category: 'rice-biryani',
    price: 359,
    isVeg: false,
    description: 'Slow-steamed dum biryani with melt-in-mouth mutton, caramelized onions, and spiced potato.',
    image: 'https://www.themealdb.com/images/media/meals/xrttsx1487339558.jpg',
    badge: 'Chef Special',
  },
  {
    id: 'rb-03',
    name: 'Paneer Dum Biryani',
    category: 'rice-biryani',
    price: 239,
    isVeg: true,
    description: 'Marinated paneer cubes sealed under aromatic basmati rice with mint and crispy shallots.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&h=600&q=80',
  },
  {
    id: 'rb-04',
    name: 'Hyderabadi Veg Biryani',
    category: 'rice-biryani',
    price: 219,
    isVeg: true,
    description: 'Garden vegetables and fragrant basmati slow-cooked with saffron, mint, and raita on the side.',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&h=600&q=80',
  },
  {
    id: 'rb-05',
    name: 'Egg Dum Biryani',
    category: 'rice-biryani',
    price: 229,
    isVeg: false,
    description: 'Two masala-seared eggs nestled in flaky aromatic biryani rice with a spiced Kolkata potato.',
    image: 'https://www.themealdb.com/images/media/meals/er4d081765186828.jpg',
  },
  {
    id: 'rb-06',
    name: 'Classic Jeera Rice',
    category: 'rice-biryani',
    price: 149,
    isVeg: true,
    description: 'Fluffy aged basmati rice tempered with crackling cumin seeds, ghee, and fresh coriander.',
    image: 'https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?auto=format&fit=crop&w=800&h=600&q=80',
  },
  {
    id: 'rb-07',
    name: 'Kashmiri Veg Pulao',
    category: 'rice-biryani',
    price: 179,
    isVeg: true,
    description: 'Mildly sweet saffron pulao studded with green peas, toasted cashews, and golden raisins.',
    image: 'https://www.themealdb.com/images/media/meals/kos9av1699014767.jpg',
  },
  {
    id: 'rb-08',
    name: 'Steamed Basmati Rice',
    category: 'rice-biryani',
    price: 119,
    isVeg: true,
    description: 'Light, perfectly steamed long-grain basmati rice ideal alongside rich curries and dal.',
    image: 'https://www.themealdb.com/images/media/meals/j8c1d51782772399.jpg',
  },

  // CHINESE (8)
  {
    id: 'ch-01',
    name: 'Veg Hakka Noodles',
    category: 'chinese',
    price: 199,
    isVeg: true,
    description: 'Classic wok-tossed noodles with crisp shredded cabbage, carrot, bell peppers, and light soy.',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&h=600&q=80',
    badge: 'Bestseller',
    featured: true,
  },
  {
    id: 'ch-02',
    name: 'Chicken Hakka Noodles',
    category: 'chinese',
    price: 239,
    isVeg: false,
    description: 'Smoky street-style noodles stir-fried with juicy chicken strips, egg ribbons, and spring onion.',
    image: 'https://www.themealdb.com/images/media/meals/uuuspp1468263334.jpg',
    badge: 'Bestseller',
  },
  {
    id: 'ch-03',
    name: 'Veg Fried Rice',
    category: 'chinese',
    price: 189,
    isVeg: true,
    description: 'Fragrant wok-fried rice tossed with finely diced veggies, garlic, and white pepper.',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&h=600&q=80',
  },
  {
    id: 'ch-04',
    name: 'Egg & Chicken Fried Rice',
    category: 'chinese',
    price: 249,
    isVeg: false,
    description: 'Fluffy rice stir-fried on high heat with diced chicken, scrambled egg, and green scallions.',
    image: 'https://www.themealdb.com/images/media/meals/wuyd2h1765655837.jpg',
  },
  {
    id: 'ch-05',
    name: 'Chilli Chicken Dry',
    category: 'chinese',
    price: 279,
    isVeg: false,
    description: 'Crisp battered chicken tossed with green chillies, onion petals, garlic, and dark soy.',
    image: 'https://www.themealdb.com/images/media/meals/1525872624.jpg',
    badge: 'Chef Special',
  },
  {
    id: 'ch-06',
    name: 'Veg Manchurian Gravy',
    category: 'chinese',
    price: 219,
    isVeg: true,
    description: 'Crisp vegetable dumplings simmered in a savory ginger-garlic and spring onion soy gravy.',
    image: 'https://www.themealdb.com/images/media/meals/1529444113.jpg',
  },
  {
    id: 'ch-07',
    name: 'Schezwan Chicken Noodles',
    category: 'chinese',
    price: 259,
    isVeg: false,
    description: 'Fiery house-made schezwan sauce tossed through smoky noodles, tender chicken, and veggies.',
    image: 'https://www.themealdb.com/images/media/meals/1529444830.jpg',
  },
  {
    id: 'ch-08',
    name: 'Chilli Paneer Gravy',
    category: 'chinese',
    price: 239,
    isVeg: true,
    description: 'Golden paneer cubes cooked in a glossy Indo-Chinese chilli garlic sauce with bell peppers.',
    image: 'https://www.themealdb.com/images/media/meals/s73ytv1765567838.jpg',
  },

  // COMBOS (8)
  {
    id: 'cb-01',
    name: 'Chicken Biryani Combo',
    category: 'combos',
    price: 329,
    isVeg: false,
    isCombo: true,
    description: 'Kolkata Chicken Biryani paired with 2 pcs Chicken Malai Kebab, cool raita, and fresh lime soda.',
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&h=600&q=80',
    badge: 'Bestseller',
  },
  {
    id: 'cb-02',
    name: 'Veg Meal Combo',
    category: 'combos',
    price: 269,
    isVeg: true,
    isCombo: true,
    description: 'Dal Makhani, Mix Veg Lababdar, 2 Butter Naan, Classic Jeera Rice, and warm Gulab Jamun.',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&h=600&q=80',
  },
  {
    id: 'cb-03',
    name: 'Chinese Combo',
    category: 'combos',
    price: 299,
    isVeg: true,
    isCombo: true,
    description: 'Half Veg Hakka Noodles, half Veg Fried Rice, Veg Manchurian Gravy, and 2 Spring Rolls.',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&h=600&q=80',
  },
  {
    id: 'cb-04',
    name: 'Family Feast Combo',
    category: 'combos',
    price: 999,
    isVeg: false,
    isCombo: true,
    description: 'Serves 3–4: Tandoori Chicken Half, Butter Chicken, Dal Makhani, 2 Biryanis, 4 Naans & 4 drinks.',
    image: 'https://images.unsplash.com/photo-1728910156510-77488f19b152?auto=format&fit=crop&w=800&h=600&q=80',
    badge: 'Chef Special',
  },
  {
    id: 'cb-05',
    name: 'Chicken Curry Meal',
    category: 'combos',
    price: 349,
    isVeg: false,
    isCombo: true,
    description: 'Classic Butter Chicken served with 2 Garlic Butter Naan, Steamed Basmati Rice, and onion salad.',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&h=600&q=80',
  },
  {
    id: 'cb-06',
    name: 'Paneer Meal Combo',
    category: 'combos',
    price: 299,
    isVeg: true,
    isCombo: true,
    description: 'Paneer Butter Masala, 2 Lachha Parathas, Crispy Paneer Tikka bites, and Fresh Mango Lassi.',
    image: 'https://images.unsplash.com/photo-1670058124043-4f55e08d0f8f?auto=format&fit=crop&w=800&h=600&q=80',
    badge: 'Bestseller',
  },
  {
    id: 'cb-07',
    name: 'Fried Rice Combo',
    category: 'combos',
    price: 319,
    isVeg: false,
    isCombo: true,
    description: 'Egg & Chicken Fried Rice paired with Chilli Chicken Gravy and a chilled Mint Virgin Mojito.',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&h=600&q=80',
  },
  {
    id: 'cb-08',
    name: 'Weekend Special Combo',
    category: 'combos',
    price: 549,
    isVeg: false,
    isCombo: true,
    description: 'Made for two: Pepper Wings, Chicken Tikka Masala, 2 Garlic Naans, Jeera Rice & 2 Brownie Sundaes.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&h=600&q=80',
    badge: 'Chef Special',
  },

  // DESSERTS (6)
  {
    id: 'ds-01',
    name: 'Warm Gulab Jamun',
    category: 'desserts',
    price: 119,
    isVeg: true,
    description: 'Soft golden khoya dumplings soaked in warm cardamom and rose-scented sugar syrup.',
    image: 'https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=800&h=600&q=80',
    badge: 'Bestseller',
  },
  {
    id: 'ds-02',
    name: 'Chocolate Brownie Sundae',
    category: 'desserts',
    price: 199,
    isVeg: true,
    description: 'Fudgy walnut brownie topped with cold vanilla ice cream, hot fudge, and roasted nuts.',
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=800&h=600&q=80',
    badge: 'Chef Special',
  },
  {
    id: 'ds-03',
    name: 'Classic Rasmalai',
    category: 'desserts',
    price: 139,
    isVeg: true,
    description: 'Chilled cottage cheese patties immersed in creamy saffron-pistachio sweetened milk.',
    image: 'https://www.themealdb.com/images/media/meals/u1gisz1784732667.jpg',
  },
  {
    id: 'ds-04',
    name: 'Vanilla Ice Cream Trio',
    category: 'desserts',
    price: 129,
    isVeg: true,
    description: 'Three velvety scoops of classic Madagascar vanilla bean finished with caramel drizzle.',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&h=600&q=80',
  },
  {
    id: 'ds-05',
    name: 'Mango Cheesecake Slice',
    category: 'desserts',
    price: 219,
    isVeg: true,
    description: 'Silky baked cheesecake layered with Alphonso mango compote over a crisp biscuit crust.',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&h=600&q=80',
  },
  {
    id: 'ds-06',
    name: 'Dark Choco Lava Cake',
    category: 'desserts',
    price: 179,
    isVeg: true,
    description: 'Warm sponge cake with a rich molten dark chocolate center served fresh out of the oven.',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=800&h=600&q=80',
    badge: 'Bestseller',
    featured: true,
  },

  // BEVERAGES (6)
  {
    id: 'bv-01',
    name: 'Classic Masala Chai',
    category: 'beverages',
    price: 69,
    isVeg: true,
    description: 'Assam tea simmered with crushed ginger, cardamom, cinnamon, and steamed milk.',
    image: 'https://www.thecocktaildb.com/images/media/drink/uyrpww1441246384.jpg',
  },
  {
    id: 'bv-02',
    name: 'Fresh Mango Lassi',
    category: 'beverages',
    price: 119,
    isVeg: true,
    description: 'Thick chilled yogurt blended smoothly with sweet ripe mango pulp and a hint of cardamom.',
    image: 'https://www.thecocktaildb.com/images/media/drink/1bw6sd1487603816.jpg',
    badge: 'Bestseller',
  },
  {
    id: 'bv-03',
    name: 'Mint Virgin Mojito',
    category: 'beverages',
    price: 139,
    isVeg: true,
    description: 'Crushed garden mint, fresh lime wedges, and sparkling soda poured over crushed ice.',
    image: 'https://www.thecocktaildb.com/images/media/drink/metwgh1606770327.jpg',
  },
  {
    id: 'bv-04',
    name: 'Iced Cold Coffee',
    category: 'beverages',
    price: 149,
    isVeg: true,
    description: 'Rich roasted espresso shaken cold with chilled milk, light sweetness, and creamy foam.',
    image: 'https://www.thecocktaildb.com/images/media/drink/ytprxy1454513855.jpg',
    badge: 'Bestseller',
  },
  {
    id: 'bv-05',
    name: 'Fresh Lime Soda',
    category: 'beverages',
    price: 89,
    isVeg: true,
    description: 'Refreshing sparkling lime cooler prepared sweet, salted, or mixed to your liking.',
    image: 'https://www.thecocktaildb.com/images/media/drink/5jdp5r1487603680.jpg',
  },
  {
    id: 'bv-06',
    name: 'Strawberry Thick Shake',
    category: 'beverages',
    price: 159,
    isVeg: true,
    description: 'Creamy café milkshake blended with sweet strawberries and chilled vanilla ice cream.',
    image: 'https://www.thecocktaildb.com/images/media/drink/deu59m1504736135.jpg',
  },
]

export const featuredDishes: MenuItem[] = menuItems.filter((item) => item.featured)
