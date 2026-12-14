import { useSeo } from '../hooks/useSeo'
import { Hero } from '../sections/home/Hero'
import { BrandIntro } from '../sections/home/BrandIntro'
import { ShopByCategory } from '../sections/home/ShopByCategory'
import { Bestsellers } from '../sections/home/Bestsellers'
import { PlantFinderSection } from '../sections/home/PlantFinderSection'
import { Storytelling } from '../sections/home/Storytelling'
import { CareJourney } from '../sections/home/CareJourney'
import { EditorialGallery } from '../sections/home/EditorialGallery'
import { VerdantStory } from '../sections/home/VerdantStory'
import { Reviews } from '../sections/home/Reviews'
import { CommunityGallery } from '../sections/home/CommunityGallery'
import { Newsletter } from '../sections/home/Newsletter'

export default function HomePage() {
  useSeo({
    title: 'VERDANT | Bring your space to life',
    description: 'Thoughtfully chosen plants and timeless botanical pieces for spaces that feel more alive. Indoor plants, designer planters, plant care and botanical gifts.',
  })
  return (
    <div>
      <Hero />
      <BrandIntro />
      <ShopByCategory />
      <Bestsellers />
      <PlantFinderSection />
      <Storytelling />
      <CareJourney />
      <EditorialGallery />
      <VerdantStory />
      <Reviews />
      <CommunityGallery />
      <Newsletter />
    </div>
  )
}
