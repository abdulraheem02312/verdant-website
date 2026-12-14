import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { AnimatedSection } from '../../components/motion/AnimatedSection'
import { SplitText } from '../../components/motion/SplitText'
import { Img } from '../../components/ui/Img'
import { categories } from '../../data/categories'
import { products } from '../../data/products'

const [plants, planters, care, gifts] = categories
const countOf = (slug: string) => products.filter((p) => p.category === slug).length

function Discover({ light = false }: { light?: boolean }) {
  return (
    <span className={`link-arrow inline-flex items-center gap-2 text-[0.9rem] font-semibold ${light ? 'text-canvas' : 'text-forest'}`}>
      <span className="link-underline">Discover</span>
      <span className={`grid h-8 w-8 place-items-center rounded-full ${light ? 'bg-lime text-forest' : 'bg-forest text-canvas'}`}>
        <ArrowUpRight size={15} />
      </span>
    </span>
  )
}

/** 04: Asymmetric editorial grid. Each category has its own composition. */
export function ShopByCategory() {
  return (
    <AnimatedSection className="section-y pt-0" aria-labelledby="categories-title">
      <div className="container-x">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow text-forest" data-reveal>
              N° 03 · Shop by category
            </p>
            <SplitText id="categories-title" className="text-h2 mt-4" text="Everything a greener |room *needs.*" />
          </div>
          <p className="max-w-md text-moss-ink lg:col-span-4 lg:col-start-9" data-reveal>
            Four small departments, each edited down to the pieces we love most. Start with a plant, finish with the pot, keep it thriving.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-12 md:gap-6">
          {/* Indoor plants: tall, text over image */}
          <Link to={`/shop/${plants.slug}`} className="group relative block md:col-span-7 md:row-span-2">
            <div className="frame zoom-on-hover aspect-[4/5] md:aspect-auto md:h-full md:min-h-[640px]" data-reveal="clip" data-parallax="0.08">
              <Img src={plants.image} alt={plants.alt} sizes="(max-width: 768px) 92vw, 56vw" position="50% 60%" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 via-30% to-transparent to-60%" />
            </div>
            <div className="on-dark absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 text-canvas sm:p-9 md:flex-row md:items-end md:justify-between" data-reveal="stagger" data-delay="0.5">
              <div>
                <p className="eyebrow text-lime">
                  {plants.eyebrow} · {countOf(plants.slug)} plants
                </p>
                <h3 className="mt-3 font-serif text-[clamp(2.2rem,1.6rem+2.4vw,4rem)] leading-none">{plants.name}</h3>
                <p className="mt-3 max-w-sm text-canvas/80">{plants.description}</p>
              </div>
              <Discover light />
            </div>
          </Link>

          {/* Planters: image, text below */}
          <Link to={`/shop/${planters.slug}`} className="group block md:col-span-5">
            <div className="frame zoom-on-hover aspect-[16/11]" data-reveal="clip" data-clip="left" data-delay="0.12">
              <Img src={planters.image} alt={planters.alt} sizes="(max-width: 768px) 92vw, 40vw" />
            </div>
            <div className="mt-5 flex items-end justify-between gap-6" data-reveal data-delay="0.35">
              <div>
                <p className="eyebrow text-moss-ink">{planters.eyebrow}</p>
                <h3 className="mt-2 font-serif text-[clamp(1.7rem,1.3rem+1.2vw,2.5rem)] leading-none">{planters.name}</h3>
                <p className="mt-2 max-w-xs text-[0.94rem] text-moss-ink">{planters.description}</p>
              </div>
              <Discover />
            </div>
          </Link>

          {/* Plant care: horizontal mini card on mint */}
          <Link to={`/shop/${care.slug}`} className="group grid grid-cols-[1fr_1.1fr] items-stretch overflow-hidden rounded-[var(--radius-card)] bg-mint md:col-span-5" data-reveal="clip" data-clip="right" data-delay="0.24">
            <div className="flex flex-col justify-between p-5 sm:p-7">
              <div>
                <p className="eyebrow text-moss-ink">{care.eyebrow}</p>
                <h3 className="mt-2 font-serif text-[clamp(1.6rem,1.3rem+1vw,2.3rem)] leading-none">{care.name}</h3>
                <p className="mt-2 text-[0.92rem] text-ink/70">{care.description}</p>
              </div>
              <div className="mt-5">
                <Discover />
              </div>
            </div>
            <div className="frame zoom-on-hover min-h-[220px] !rounded-none">
              <Img src={care.image} alt={care.alt} sizes="(max-width: 768px) 50vw, 22vw" />
            </div>
          </Link>

          {/* Gifts: full-width banner, forest with image */}
          <Link to={`/shop/${gifts.slug}`} className="on-dark group relative grid overflow-hidden rounded-[var(--radius-panel)] bg-forest text-canvas md:col-span-12 md:grid-cols-12" data-reveal="clip" data-clip="center">
            <div className="relative z-10 flex flex-col justify-between gap-8 p-7 sm:p-10 md:col-span-5 lg:p-14">
              <div>
                <p className="eyebrow text-lime">{gifts.eyebrow} · Botanical gifts</p>
                <h3 className="mt-4 font-serif text-[clamp(2rem,1.4rem+2.2vw,3.6rem)] leading-[1.02]">A present that keeps on growing.</h3>
                <p className="mt-4 max-w-sm text-canvas/75">{gifts.description} Gift sets arrive wrapped in recycled kraft with a handwritten card.</p>
              </div>
              <Discover light />
            </div>
            <div className="frame zoom-on-hover min-h-[280px] !rounded-none md:col-span-7 md:min-h-[440px]" data-parallax="0.06">
              <Img src={gifts.image} alt={gifts.alt} sizes="(max-width: 768px) 92vw, 58vw" />
              <div className="absolute inset-y-0 left-0 hidden w-1/3 bg-gradient-to-r from-forest to-transparent md:block" />
            </div>
          </Link>
        </div>
      </div>
    </AnimatedSection>
  )
}
