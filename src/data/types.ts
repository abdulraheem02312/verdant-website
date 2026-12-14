export type CategorySlug = 'indoor-plants' | 'planters' | 'plant-care' | 'collections'

export type Light = 'low' | 'medium' | 'bright'
export type CareTime = 'minimal' | 'some' | 'devoted'
export type Size = 'small' | 'medium' | 'large'
export type Humidity = 'humid' | 'average' | 'dry'
export type Difficulty = 'easy' | 'moderate' | 'expert'

export interface PlantCare {
  /** Light levels the plant is happy in, best first. */
  light: Light[]
  difficulty: Difficulty
  size: Size
  /** Does the plant prefer humid air, cope with dry air, or not mind either? */
  humidity: 'loves-humid' | 'adaptable' | 'tolerates-dry'
  petSafe: boolean
  water: string
  lightNote: string
  humidityNote: string
}

export interface Product {
  slug: string
  name: string
  latin?: string
  category: CategorySlug
  price: number
  rating: number
  badge?: 'Bestseller' | 'New' | 'Rare' | 'Gift'
  /** Base image path inside /public/images without extension, e.g. "products/monstera-deliciosa". */
  image: string
  /** Secondary image shown on card hover and in the gallery. */
  hoverImage: string
  gallery: { src: string; alt: string }[]
  alt: string
  short: string
  description: string[]
  features: string[]
  specs: { label: string; value: string }[]
  care?: PlantCare
  featured?: number
}

export interface Category {
  slug: CategorySlug
  name: string
  shortName: string
  eyebrow: string
  description: string
  intro: string
  image: string
  alt: string
  /** Optional wide image for the shop page header, when the card image is portrait. */
  banner?: string
  bannerAlt?: string
  bannerPosition?: string
}
