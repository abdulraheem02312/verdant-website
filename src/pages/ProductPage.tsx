import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronRight, Droplets, PawPrint, ShoppingBag, Sprout, Sun, Truck, Wind, Leaf } from 'lucide-react'
import { useSeo } from '../hooks/useSeo'
import { productBySlug, products, bestsellers } from '../data/products'
import { categoryBySlug, categoryLabel } from '../data/categories'
import { useShop } from '../context/ShopContext'
import { ProductGallery } from '../components/product/ProductGallery'
import { ProductCarousel } from '../components/product/ProductCarousel'
import { WishlistButton } from '../components/product/WishlistButton'
import { QuantityStepper } from '../components/ui/QuantityStepper'
import { Accordion } from '../components/ui/Accordion'
import { Stars } from '../components/ui/Stars'
import { Button } from '../components/ui/Button'
import { Img } from '../components/ui/Img'
import { AnimatedSection } from '../components/motion/AnimatedSection'
import { formatPrice } from '../utils/format'
import NotFoundPage from './NotFoundPage'

const difficultyLabel = { easy: 'Easy going', moderate: 'Some attention', expert: 'For keen growers' }
const lightLabel = { low: 'Low light', medium: 'Bright, indirect', bright: 'Direct sun' }

export default function ProductPage() {
  const { slug = '' } = useParams()
  const product = productBySlug(slug)
  const { addToCart } = useShop()
  const [qty, setQty] = useState(1)
  const [showBar, setShowBar] = useState(false)
  const buyRef = useRef<HTMLDivElement>(null)

  useSeo({
    title: product ? `${product.name}${product.latin ? ` (${product.latin})` : ''}` : 'Product not found',
    description: product ? `${product.short} ${formatPrice(product.price)} at VERDANT.` : 'This product could not be found.',
    image: product ? `/images/${product.image}.webp` : undefined,
  })

  useEffect(() => setQty(1), [slug])

  // Sticky add-to-bag bar on small screens once the main button scrolls out of view.
  useEffect(() => {
    const el = buyRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setShowBar(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [slug])

  if (!product) return <NotFoundPage />

  const cat = categoryBySlug(product.category)!
  const related = [...products.filter((p) => p.category === product.category && p.slug !== product.slug), ...bestsellers.filter((p) => p.category !== product.category)].slice(0, 8)
  const care = product.care

  const careCards = care
    ? [
        { Icon: Sun, title: 'Light', value: lightLabel[care.light[0]], text: care.lightNote },
        { Icon: Droplets, title: 'Water', value: care.water.split(/[,;.]/)[0], text: care.water },
        { Icon: Wind, title: 'Air', value: care.humidity === 'loves-humid' ? 'Loves humidity' : care.humidity === 'tolerates-dry' ? 'Fine in dry rooms' : 'Adaptable', text: care.humidityNote },
        { Icon: PawPrint, title: 'Pets', value: care.petSafe ? 'Pet friendly' : 'Keep out of reach', text: care.petSafe ? 'Considered non-toxic to cats and dogs.' : 'Mildly toxic if chewed by cats or dogs. Place it up high or out of reach.' },
      ]
    : []

  return (
    <div className="pb-[clamp(72px,9vw,140px)]">
      <div className="container-x pt-[calc(var(--header-h)+var(--announce-h)+24px)]">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-[0.8rem] text-moss-ink">
            <li className="flex items-center gap-1.5">
              <Link to="/" className="link-underline hover:text-ink">Home</Link>
              <ChevronRight size={13} aria-hidden="true" />
            </li>
            <li className="flex items-center gap-1.5">
              <Link to={`/shop/${cat.slug}`} className="link-underline hover:text-ink">{cat.name}</Link>
              <ChevronRight size={13} aria-hidden="true" />
            </li>
            <li aria-current="page" className="text-ink">{product.name}</li>
          </ol>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <motion.div className="lg:col-span-7" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            <ProductGallery images={product.gallery} name={product.name} />
          </motion.div>

          <motion.div className="lg:col-span-5" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}>
            <div className="lg:sticky lg:top-[calc(var(--header-h)+28px)]">
              <div className="flex flex-wrap items-center gap-2">
                <p className="eyebrow text-moss-ink">{categoryLabel(product.category)}</p>
                {product.badge && <span className="rounded-full bg-lime px-2.5 py-1 text-[0.64rem] font-bold uppercase tracking-[0.14em] text-forest">{product.badge}</span>}
              </div>
              <h1 className="mt-3 font-serif text-[clamp(2.3rem,1.7rem+2.4vw,4rem)] leading-[1.02]">{product.name}</h1>
              {product.latin && <p className="mt-2 font-serif text-lg italic text-moss-ink">{product.latin}</p>}
              <div className="mt-4 flex items-center gap-4">
                <Stars rating={product.rating} showValue size={15} />
                <span className="h-4 w-px bg-ink/15" aria-hidden="true" />
                <span className="text-[0.82rem] text-moss-ink">Demo rating</span>
              </div>
              <p className="mt-6 font-serif text-[2.2rem] leading-none tabular-nums">{formatPrice(product.price)}</p>
              <p className="text-lead mt-5 text-ink/80">{product.short}</p>

              {care && (
                <ul className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                  {[
                    { Icon: Sun, label: lightLabel[care.light[0]] },
                    { Icon: Sprout, label: difficultyLabel[care.difficulty] },
                    { Icon: Wind, label: care.humidity === 'loves-humid' ? 'Humid rooms' : care.humidity === 'tolerates-dry' ? 'Dry-air tolerant' : 'Any room' },
                    { Icon: PawPrint, label: care.petSafe ? 'Pet friendly' : 'Not pet safe' },
                  ].map(({ Icon, label }) => (
                    <li key={label} className="flex items-center gap-2 rounded-2xl bg-mint px-3 py-2.5 text-[0.8rem] font-semibold text-forest">
                      <Icon size={16} className="shrink-0" aria-hidden="true" /> {label}
                    </li>
                  ))}
                </ul>
              )}

              <div ref={buyRef} className="mt-8 flex flex-wrap items-center gap-3">
                <QuantityStepper value={qty} onChange={setQty} label={`Quantity of ${product.name}`} />
                <Button
                  onClick={() => addToCart(product.slug, qty, { openDrawer: true })}
                  className="min-w-[15rem] flex-1 max-sm:order-last max-sm:basis-full"
                  icon={
                    <>
                      <ShoppingBag />
                      <ShoppingBag />
                    </>
                  }
                >
                  Add to bag · {formatPrice(product.price * qty)}
                </Button>
                <WishlistButton slug={product.slug} name={product.name} size="md" className="max-sm:ml-auto !bg-white shadow-[inset_0_0_0_1.5px_rgb(25_43_36/0.12)]" />
              </div>

              <ul className="mt-6 space-y-2.5 text-[0.88rem] text-ink/75">
                <li className="flex items-center gap-2.5">
                  <Truck size={17} className="text-forest" aria-hidden="true" /> Complimentary delivery on orders over $100
                </li>
                <li className="flex items-center gap-2.5">
                  <Leaf size={17} className="text-forest" aria-hidden="true" /> Settled in our glasshouse, packed upright with a care card
                </li>
              </ul>

              <h2 className="sr-only">Product details</h2>
              <Accordion
                className="mt-8"
                items={[
                  { title: 'Description', content: product.description.map((d) => <p key={d.slice(0, 20)} className="mb-3 last:mb-0">{d}</p>) },
                  {
                    title: 'Features',
                    content: (
                      <ul className="space-y-2">
                        {product.features.map((f) => (
                          <li key={f} className="flex gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    ),
                  },
                  {
                    title: 'Details',
                    content: (
                      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
                        {product.specs.map((s) => (
                          <div key={s.label} className="contents">
                            <dt className="text-moss-ink">{s.label}</dt>
                            <dd className="font-semibold text-ink">{s.value}</dd>
                          </div>
                        ))}
                      </dl>
                    ),
                  },
                  {
                    title: 'Delivery and returns',
                    content: (
                      <p>
                        Delivery is complimentary on orders over $100. Plants can be returned within 30 days if they arrive damaged. Read our{' '}
                        <Link to="/shipping-returns" className="link-underline link-underline--static font-semibold text-forest">
                          shipping and returns
                        </Link>{' '}
                        policy for details. This is a demo store, so no orders are shipped.
                      </p>
                    ),
                  },
                ]}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {care && (
        <AnimatedSection className="container-x mt-20 md:mt-28" aria-labelledby="care-guide-title">
          <div className="grid gap-8 rounded-[var(--radius-panel)] bg-forest p-6 text-canvas sm:p-10 lg:grid-cols-12 lg:p-14">
            <div className="on-dark lg:col-span-4">
              <p className="eyebrow text-lime" data-reveal>Care guide</p>
              <h2 id="care-guide-title" className="text-h2 mt-4" data-reveal>
                Keeping your {product.name} <span className="italic text-lime">happy.</span>
              </h2>
              <p className="mt-4 text-canvas/70" data-reveal>A shorter version of the card that arrives with your plant.</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-8" data-reveal="stagger">
              {careCards.map(({ Icon, title, value, text }) => (
                <li key={title} className="rounded-3xl bg-canvas/[0.06] p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-lime text-forest">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <p className="eyebrow mt-5 text-canvas/60">{title}</p>
                  <p className="mt-1.5 font-serif text-[1.45rem] leading-tight">{value}</p>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-canvas/70">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>
      )}

      {!care && (
        <AnimatedSection className="container-x mt-20 md:mt-28">
          <div className="grid items-center gap-8 overflow-hidden rounded-[var(--radius-panel)] bg-mint md:grid-cols-2">
            <div className="p-8 sm:p-12" data-reveal>
              <p className="eyebrow text-forest">Styling note</p>
              <p className="text-h3 mt-4">Pair it with a plant that suits your light.</p>
              <p className="mt-3 max-w-md text-ink/70">Not sure which plant? Five quick questions and we will suggest three that will thrive in your space.</p>
              <div className="mt-6">
                <Button to="/plant-finder">Find your plant</Button>
              </div>
            </div>
            <div className="frame aspect-[4/3] !rounded-none md:aspect-auto md:h-full md:min-h-[360px]" data-reveal="clip">
              <Img src={product.gallery[2].src} alt={product.gallery[2].alt} sizes="(max-width: 768px) 92vw, 46vw" />
            </div>
          </div>
        </AnimatedSection>
      )}

      <AnimatedSection className="container-x mt-20 md:mt-28" aria-labelledby="related-title">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-forest" data-reveal>You may also like</p>
            <h2 id="related-title" className="text-h2 mt-3" data-reveal>
              Good company for your <span className="italic">{cat.shortName.toLowerCase()}.</span>
            </h2>
          </div>
          <Link to={`/shop/${cat.slug}`} className="link-underline link-underline--static hidden shrink-0 font-semibold text-forest sm:inline-flex">
            View all {cat.name.toLowerCase()}
          </Link>
        </div>
        <div className="mt-10" data-reveal>
          <ProductCarousel products={related} label="Related products" />
        </div>
      </AnimatedSection>

      {/* Mobile sticky add to bag */}
      <AnimatePresence>
        {showBar && (
          <motion.div
            className="fixed inset-x-3 bottom-3 z-40 flex items-center gap-3 rounded-[22px] bg-canvas p-2.5 shadow-[0_20px_50px_-12px_rgb(25_43_36/0.45)] ring-1 ring-ink/8 lg:hidden"
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            exit={{ y: 120 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="frame aspect-square w-12 shrink-0 !rounded-xl">
              <Img src={product.image} alt="" sizes="48px" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-serif text-[1.05rem] leading-tight">{product.name}</span>
              <span className="text-[0.82rem] text-moss-ink">{formatPrice(product.price)}</span>
            </span>
            <button type="button" onClick={() => addToCart(product.slug, qty, { openDrawer: true })} className="btn btn--primary btn--sm btn--no-icon">
              <span>Add to bag</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
