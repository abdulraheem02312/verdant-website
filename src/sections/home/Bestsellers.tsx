import { Link } from 'react-router-dom'
import { AnimatedSection } from '../../components/motion/AnimatedSection'
import { SplitText } from '../../components/motion/SplitText'
import { ProductCarousel } from '../../components/product/ProductCarousel'
import { bestsellers, products } from '../../data/products'

/** 05: Bestseller carousel on a white band. */
export function Bestsellers() {
  return (
    <AnimatedSection className="section-y relative bg-white" aria-labelledby="bestsellers-title">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-forest" data-reveal>
              N° 04 · Bestsellers
            </p>
            <SplitText id="bestsellers-title" className="text-h2 mt-4 max-w-[15ch]" text="Green favourites, chosen *for you.*" />
          </div>
          <div className="flex items-center gap-6" data-reveal>
            <p className="hidden max-w-[16rem] text-[0.92rem] text-moss-ink lg:block">The plants and pieces our studio reaches for again and again.</p>
            <Link to="/shop" className="link-underline link-underline--static shrink-0 font-semibold text-forest">
              Shop all ({products.length})
            </Link>
          </div>
        </div>
        <div className="mt-12 md:mt-16">
          <ProductCarousel products={bestsellers} label="Bestselling products" reveal />
        </div>
      </div>
    </AnimatedSection>
  )
}
