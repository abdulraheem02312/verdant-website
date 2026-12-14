import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Plus } from 'lucide-react'
import { gsap, motionDisabled } from '../../animations/gsap'
import type { Product } from '../../data/types'
import { useShop } from '../../context/ShopContext'
import { categoryLabel } from '../../data/categories'
import { formatPrice } from '../../utils/format'
import { Img } from '../ui/Img'
import { Stars } from '../ui/Stars'
import { WishlistButton } from './WishlistButton'

type Props = {
  product: Product
  sizes?: string
  priority?: boolean
  /** Visual tone of the image well. */
  tone?: 'mint' | 'white'
  className?: string
}

const badgeTone: Record<NonNullable<Product['badge']>, string> = {
  Bestseller: 'bg-lime text-forest',
  New: 'bg-clay text-ink',
  Rare: 'bg-forest text-canvas',
  Gift: 'bg-white text-forest ring-1 ring-ink/10',
}

/**
 * Product card: image swaps to a detail crop on hover, quick add slides up,
 * wishlist toggle in the corner. On touch screens quick add is a visible round button.
 */
export function ProductCard({ product, sizes = '(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 25vw', priority, className = '' }: Props) {
  const { addToCart } = useShop()
  const well = useRef<HTMLDivElement>(null)
  const cursor = useRef<HTMLSpanElement>(null)

  // A 'View' disc follows the mouse over the photo: it says the image opens the product.
  // It steps aside over the card's own buttons (wishlist, quick add). Mouse only, full motion only.
  useEffect(() => {
    const el = well.current
    const c = cursor.current
    if (!el || !c || !window.matchMedia('(hover: hover) and (pointer: fine)').matches || motionDisabled()) return
    gsap.set(c, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0, display: 'grid' })
    const xTo = gsap.quickTo(c, 'x', { duration: 0.5, ease: 'power3.out' })
    const yTo = gsap.quickTo(c, 'y', { duration: 0.5, ease: 'power3.out' })
    let shown = false
    const show = (on: boolean) => {
      if (on === shown) return
      shown = on
      gsap.to(c, on ? { scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(1.7)' } : { scale: 0, opacity: 0, duration: 0.3, ease: 'power3.out' })
    }
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      if (!shown) gsap.set(c, { x: e.clientX - r.left, y: e.clientY - r.top })
      xTo(e.clientX - r.left)
      yTo(e.clientY - r.top)
      show(!(e.target as Element).closest('button'))
    }
    const leave = () => show(false)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      gsap.killTweensOf(c)
    }
  }, [])
  return (
    <article className={`group relative ${className}`}>
      <div ref={well} className="relative">
        <Link to={`/product/${product.slug}`} className="block rounded-[var(--radius-card)]" tabIndex={-1} aria-hidden="true">
          <div className="frame aspect-[4/5]">
            <Img src={product.image} alt={product.alt} sizes={sizes} priority={priority} className="transition-[transform,opacity] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
            <Img
              src={product.hoverImage}
              alt=""
              sizes={sizes}
              className="opacity-0 transition-[transform,opacity] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] [@media(hover:hover)]:group-hover:scale-100 [@media(hover:hover)]:group-hover:opacity-100 scale-110"
            />
          </div>
        </Link>
        <span ref={cursor} className="pointer-events-none absolute left-0 top-0 z-[5] hidden h-[4.6rem] w-[4.6rem] place-items-center rounded-full bg-lime text-[0.78rem] font-bold text-forest shadow-xl" aria-hidden="true">
          <span className="flex items-center gap-0.5">
            View <ArrowUpRight size={13} strokeWidth={2.4} />
          </span>
        </span>
        {product.badge && (
          <span className={`pointer-events-none absolute left-3 top-3 rounded-full px-3 py-1.5 text-[0.66rem] font-bold uppercase tracking-[0.14em] ${badgeTone[product.badge]}`}>
            {product.badge}
          </span>
        )}
        <WishlistButton slug={product.slug} name={product.name} className="absolute right-3 top-3" />

        {/* Quick add: slides up on hover (mouse), round button on touch */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 hidden translate-y-3 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] [@media(hover:hover)]:block [@media(hover:hover)]:group-hover:pointer-events-auto [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:pointer-events-auto [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100">
          <button type="button" onClick={() => addToCart(product.slug)} className="btn btn--primary btn--sm btn--block" aria-label={`Quick add ${product.name} to bag`}>
            <span>Quick add</span>
            <span className="btn__icon" aria-hidden="true">
              <Plus />
              <Plus />
            </span>
          </button>
        </div>
        <button
          type="button"
          onClick={() => addToCart(product.slug)}
          className="absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-forest text-canvas shadow-lg transition-transform active:scale-90 [@media(hover:hover)]:hidden"
          aria-label={`Quick add ${product.name} to bag`}
        >
          <Plus size={18} />
        </button>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4 px-1">
        <div className="min-w-0">
          <p className="eyebrow text-[0.64rem] text-moss-ink">{categoryLabel(product.category)}</p>
          <h3 className="mt-1.5 font-serif text-[1.3rem] leading-[1.15] md:text-[1.4rem]">
            <Link to={`/product/${product.slug}`} className="link-underline">
              {product.name}
            </Link>
          </h3>
          <Stars rating={product.rating} showValue className="mt-2" />
        </div>
        <p className="shrink-0 pt-5 font-semibold tabular-nums">{formatPrice(product.price)}</p>
      </div>
    </article>
  )
}
