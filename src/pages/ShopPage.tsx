import { useMemo, useState, type ReactNode } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { SlidersHorizontal, X } from 'lucide-react'
import { useSeo } from '../hooks/useSeo'
import { PageHeader } from '../components/layout/PageHeader'
import { ProductCard } from '../components/product/ProductCard'
import { Img } from '../components/ui/Img'
import { Button } from '../components/ui/Button'
import { categories, categoryBySlug } from '../data/categories'
import { products } from '../data/products'
import { searchProducts } from '../utils/search'
import type { Light, Product, Size } from '../data/types'

const sorts = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price, low to high' },
  { value: 'price-desc', label: 'Price, high to low' },
  { value: 'rating', label: 'Top rated' },
  { value: 'name', label: 'Name, A to Z' },
]

const lightLabels: Record<Light, string> = { low: 'Low light', medium: 'Indirect light', bright: 'Bright sun' }
const sizeLabels: Record<Size, string> = { small: 'Small', medium: 'Medium', large: 'Statement' }

const selectArrow =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23183D32' stroke-width='2.5'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")"

type GridItem = { kind: 'product'; product: Product } | { kind: 'promo' }

export default function ShopPage() {
  const { category } = useParams()
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const cat = category ? categoryBySlug(category) : undefined

  const q = params.get('q') ?? ''
  const light = params.get('light') as Light | null
  const size = params.get('size') as Size | null
  const pet = params.get('pet') === '1'
  const max = params.get('max') ? Number(params.get('max')) : null
  const sort = params.get('sort') ?? 'featured'
  const plantFilters = !cat || cat.slug === 'indoor-plants'

  useSeo({
    title: cat ? cat.name : q ? `Search: ${q}` : 'Shop all',
    description: cat ? cat.intro : 'Shop the full VERDANT collection: sculptural indoor plants, designer planters, plant-care tools and botanical gifts.',
    image: cat ? `/images/${cat.image}.webp` : undefined,
  })

  const list = useMemo(() => {
    let l = cat ? products.filter((p) => p.category === cat.slug) : products
    if (q) l = searchProducts(q, l)
    if (light) l = l.filter((p) => p.care?.light.includes(light))
    if (size) l = l.filter((p) => p.care?.size === size)
    if (pet) l = l.filter((p) => (p.care ? p.care.petSafe : p.category !== 'collections' || p.slug === 'windowsill-trio'))
    if (max) l = l.filter((p) => p.price <= max)
    const sorted = [...l]
    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating)
        break
      case 'name':
        sorted.sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        if (!q) sorted.sort((a, b) => (a.featured ?? 99) - (b.featured ?? 99))
    }
    return sorted
  }, [cat, q, light, size, pet, max, sort])

  if (category && !cat) return <Navigate to="/shop" replace />

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params)
    if (value === null || value === '') next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }
  const clearAll = () => setParams(new URLSearchParams(sort !== 'featured' ? { sort } : {}), { replace: true })

  const active: { label: string; clear: () => void }[] = []
  if (q) active.push({ label: `“${q}”`, clear: () => setParam('q', null) })
  if (light) active.push({ label: lightLabels[light], clear: () => setParam('light', null) })
  if (size) active.push({ label: sizeLabels[size], clear: () => setParam('size', null) })
  if (pet) active.push({ label: 'Pet friendly', clear: () => setParam('pet', null) })
  if (max) active.push({ label: `Under $${max}`, clear: () => setParam('max', null) })

  const items: GridItem[] = list.map((product) => ({ kind: 'product', product }))
  if (active.length === 0 && list.length > 4 && (!cat || cat.slug === 'indoor-plants')) items.splice(4, 0, { kind: 'promo' })
  const suffix = params.toString() ? `?${params.toString()}` : ''

  return (
    <div className="pb-[clamp(72px,9vw,140px)]">
      <PageHeader
        eyebrow={cat ? `${cat.eyebrow} · ${cat.shortName}` : 'The collection'}
        title={cat ? cat.name : q ? `Results for *${q}*` : 'Shop *all.*'}
        intro={<p>{cat ? cat.intro : 'Sculptural plants, designer planters, quiet tools and gifts that keep growing. Everything we sell, in one place.'}</p>}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Shop', to: cat ? '/shop' : undefined }, ...(cat ? [{ label: cat.name }] : [])]}
        image={cat ? { src: cat.banner ?? cat.image, alt: cat.bannerAlt ?? cat.alt, position: cat.bannerPosition } : undefined}
      />

      <div className="container-x mt-10 md:mt-14">
        {/* Category tabs */}
        <nav aria-label="Categories" className="no-scrollbar -mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)]">
          <ul className="flex w-max gap-2">
            <li>
              <Link to={`/shop${suffix}`} className="chip" aria-current={!cat ? 'page' : undefined}>
                All <span className="opacity-60">{products.length}</span>
              </Link>
            </li>
            {categories.map((c) => (
              <li key={c.slug}>
                <Link to={`/shop/${c.slug}${suffix}`} className="chip" aria-current={cat?.slug === c.slug ? 'page' : undefined}>
                  {c.name} <span className="opacity-60">{products.filter((p) => p.category === c.slug).length}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Toolbar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-ink/10 py-4">
          <p className="text-[0.92rem] text-moss-ink" aria-live="polite">
            Showing <strong className="font-semibold text-ink">{list.length}</strong> {list.length === 1 ? 'piece' : 'pieces'}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {plantFilters && (
              <button type="button" className="chip lg:hidden" aria-expanded={filtersOpen} aria-controls="shop-filters" onClick={() => setFiltersOpen((o) => !o)}>
                <SlidersHorizontal size={15} /> Filters {active.length > 0 && <span className="rounded-full bg-lime px-1.5 text-[0.7rem] text-forest">{active.length}</span>}
              </button>
            )}
            <label className="flex items-center gap-2 text-[0.86rem] text-moss-ink">
              <span className="hidden sm:inline">Sort by</span>
              <select
                value={sort}
                onChange={(e) => setParam('sort', e.target.value === 'featured' ? null : e.target.value)}
                className="chip cursor-pointer appearance-none pr-9 font-semibold text-ink"
                style={{ backgroundImage: selectArrow, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '12px' }}
                aria-label="Sort products"
              >
                {sorts.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Filters */}
        {plantFilters ? (
          <div id="shop-filters" className={`${filtersOpen ? 'grid' : 'hidden'} gap-5 border-b border-ink/10 py-5 lg:flex lg:flex-wrap lg:items-center lg:gap-8`}>
            <FilterGroup label="Light">
              {(Object.keys(lightLabels) as Light[]).map((l) => (
                <button key={l} type="button" className="chip" aria-pressed={light === l} onClick={() => setParam('light', light === l ? null : l)}>
                  {lightLabels[l]}
                </button>
              ))}
            </FilterGroup>
            <FilterGroup label="Size">
              {(Object.keys(sizeLabels) as Size[]).map((s) => (
                <button key={s} type="button" className="chip" aria-pressed={size === s} onClick={() => setParam('size', size === s ? null : s)}>
                  {sizeLabels[s]}
                </button>
              ))}
            </FilterGroup>
            <FilterGroup label="Home">
              <button type="button" className="chip" aria-pressed={pet} onClick={() => setParam('pet', pet ? null : '1')}>
                Pet friendly
              </button>
              <button type="button" className="chip" aria-pressed={max === 40} onClick={() => setParam('max', max === 40 ? null : '40')}>
                Under $40
              </button>
            </FilterGroup>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2 py-5">
            <button type="button" className="chip" aria-pressed={max === 40} onClick={() => setParam('max', max === 40 ? null : '40')}>
              Under $40
            </button>
          </div>
        )}

        {active.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-5">
            {active.map((a) => (
              <button key={a.label} type="button" onClick={a.clear} className="inline-flex items-center gap-1.5 rounded-full bg-mint px-3 py-1.5 text-[0.82rem] font-semibold text-forest transition-colors hover:bg-forest hover:text-canvas" aria-label={`Remove filter ${a.label}`}>
                {a.label} <X size={13} />
              </button>
            ))}
            <button type="button" onClick={clearAll} className="link-underline link-underline--static ml-2 text-[0.82rem] font-semibold text-moss-ink hover:text-ink">
              Clear all
            </button>
          </div>
        )}

        {/* Grid */}
        <h2 className="sr-only">Products</h2>
        {list.length === 0 ? (
          <div className="mt-12 grid place-items-center rounded-[var(--radius-panel)] bg-mint px-6 py-20 text-center">
            <p className="font-serif text-3xl">Nothing matches just yet.</p>
            <p className="mt-2 max-w-sm text-moss-ink">Try removing a filter, or let the plant finder suggest three plants for your space.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button onClick={clearAll} variant="primary" icon={false}>
                Clear filters
              </Button>
              <Button to="/plant-finder" variant="secondary">
                Plant finder
              </Button>
            </div>
          </div>
        ) : (
          <ul className="mt-10 grid grid-cols-1 gap-x-5 gap-y-12 min-[480px]:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 2xl:gap-x-7">
            <AnimatePresence mode="popLayout" initial={false}>
              {items.map((item, i) => (
                <motion.li
                  key={item.kind === 'promo' ? 'promo' : item.product.slug}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: Math.min(i, 8) * 0.04, ease: [0.16, 1, 0.3, 1] } }}
                  exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
                >
                  {item.kind === 'promo' ? <FinderPromo /> : <ProductCard product={item.product} priority={i < 3} />}
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </div>
    </div>
  )
}

function FilterGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label={label}>
      <span className="eyebrow mr-1 w-full text-[0.64rem] text-moss-ink lg:w-auto">{label}</span>
      {children}
    </div>
  )
}

function FinderPromo() {
  return (
    <Link to="/plant-finder" className="on-dark group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-[var(--radius-card)] bg-forest p-6 text-canvas">
      <div className="frame zoom-on-hover absolute inset-0 !rounded-none opacity-75">
        <Img src="editorial/plant-finder" alt="" sizes="(max-width: 768px) 92vw, 30vw" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/50 to-transparent" />
      <div className="relative">
        <p className="eyebrow text-lime">Not sure where to start?</p>
        <p className="mt-3 font-serif text-[2rem] leading-[1.05]">Five questions, three plants that suit you.</p>
        <span className="mt-5 inline-flex items-center gap-2 font-semibold">
          <span className="link-underline">Take the plant finder</span>
        </span>
      </div>
    </Link>
  )
}
