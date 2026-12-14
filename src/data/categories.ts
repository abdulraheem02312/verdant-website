import type { Category, CategorySlug } from './types'

export const categories: Category[] = [
  {
    slug: 'indoor-plants',
    name: 'Indoor Plants',
    shortName: 'Plants',
    eyebrow: 'N° 01',
    description: 'Sculptural greens and easy companions, acclimatised before they travel.',
    intro:
      'From statement trees to shelf-sized companions, every plant is grown slowly and settled in our greenhouse before it comes to you.',
    image: 'categories/indoor-plants',
    alt: 'Lush indoor plants arranged on stepped stone plinths beside a sunny window',
    banner: 'categories/indoor-plants-wide',
    bannerAlt: 'A fiddle leaf fig, monstera, calathea, snake plant and pothos grouped on travertine plinths beside tall windows',
  },
  {
    slug: 'planters',
    name: 'Designer Planters',
    shortName: 'Planters',
    eyebrow: 'N° 02',
    description: 'Stoneware, travertine and clay, made to be looked at.',
    intro: 'Hand-glazed stoneware, honed stone and breathable clay. Planters that hold their own, with or without a plant.',
    image: 'categories/designer-planters',
    alt: 'Sculptural ceramic and stone planters on a pale oak shelf',
  },
  {
    slug: 'plant-care',
    name: 'Plant Care',
    shortName: 'Care',
    eyebrow: 'N° 03',
    description: 'The quiet tools that keep everything green.',
    intro: 'Snips, misters, watering cans and gentle food. The small rituals that keep a plant thriving for years.',
    image: 'categories/plant-care',
    bannerPosition: '50% 35%',
    alt: 'Plant care tools, a brass mister and a watering can on natural linen',
  },
  {
    slug: 'collections',
    name: 'Botanical Gifts',
    shortName: 'Gifts',
    eyebrow: 'N° 04',
    description: 'Wrapped, written and ready to make someone’s day.',
    intro: 'Curated sets and gift boxes, wrapped in recycled kraft with a handwritten card. A present that keeps growing.',
    image: 'categories/botanical-gifts',
    alt: 'A potted plant wrapped in kraft paper with a ribbon and a blank card',
  },
]

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug)

export const categoryLabel = (slug: CategorySlug) => {
  switch (slug) {
    case 'indoor-plants':
      return 'Indoor Plant'
    case 'planters':
      return 'Designer Planter'
    case 'plant-care':
      return 'Plant Care'
    case 'collections':
      return 'Botanical Gift'
  }
}
