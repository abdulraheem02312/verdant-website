import { useCallback, useEffect, useRef, useState, type PointerEvent as RPointerEvent, type MouseEvent as RMouseEvent } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Product } from '../../data/types'
import { ProductCard } from './ProductCard'
import { Magnetic } from '../motion/Magnetic'

/** `reveal`: cards slide onto the shelf from the right when the carousel scrolls into view (inside an AnimatedSection). */
type Props = { products: Product[]; label: string; className?: string; reveal?: boolean }

/**
 * Horizontal product carousel. Native scroll with snap (touch and trackpad), previous/next
 * buttons, mouse drag on desktop, keyboard arrows, and a progress line.
 */
export function ProductCarousel({ products, label, className = '', reveal = false }: Props) {
  const track = useRef<HTMLUListElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const [progress, setProgress] = useState(0)
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false })

  const update = useCallback(() => {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft < max - 4)
    setProgress(max > 0 ? el.scrollLeft / max : 1)
  }, [])

  useEffect(() => {
    const el = track.current
    if (!el) return
    update()
    el.addEventListener('scroll', update, { passive: true })
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', update)
      ro.disconnect()
    }
  }, [update])

  const step = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('li')
    const gap = parseFloat(getComputedStyle(el).columnGap || '0')
    const w = card ? card.getBoundingClientRect().width + gap : el.clientWidth * 0.8
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * w, behavior: reduce ? 'auto' : 'smooth' })
  }

  // Mouse drag (pointer: fine only). Touch keeps native momentum scrolling.
  const onPointerDown = (e: RPointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    const el = track.current!
    drag.current = { active: true, startX: e.clientX, startLeft: el.scrollLeft, moved: false }
  }
  const onPointerMove = (e: RPointerEvent) => {
    const d = drag.current
    if (!d.active) return
    const dx = e.clientX - d.startX
    if (Math.abs(dx) > 6 && !d.moved) {
      d.moved = true
      track.current!.style.scrollSnapType = 'none'
      track.current!.setPointerCapture(e.pointerId)
    }
    if (d.moved) track.current!.scrollLeft = d.startLeft - dx
  }
  const endDrag = (e: RPointerEvent) => {
    const d = drag.current
    if (!d.active) return
    d.active = false
    const el = track.current!
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId)
    if (d.moved) {
      el.style.scrollSnapType = ''
      // Let snapping settle on the nearest card.
      el.scrollBy({ left: 1, behavior: 'smooth' })
    }
  }
  const onClickCapture = (e: RMouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault()
      e.stopPropagation()
      drag.current.moved = false
    }
  }

  return (
    <div className={className}>
      <ul
        data-reveal={reveal ? 'stagger' : undefined}
        data-from="right"
        ref={track}
        className="no-scrollbar -mx-[var(--gutter)] flex snap-x snap-mandatory gap-[clamp(14px,1.6vw,28px)] overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-2 [@media(pointer:fine)]:cursor-grab [@media(pointer:fine)]:active:cursor-grabbing"
        aria-label={label}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
      >
        {products.map((p) => (
          <li key={p.slug} className="w-[min(78vw,340px)] shrink-0 snap-start sm:w-[44vw] md:w-[36vw] lg:w-[27vw] xl:w-[22.5vw] 3xl:w-[19vw]" data-carousel-item>
            <ProductCard product={p} sizes="(max-width: 640px) 78vw, (max-width: 1024px) 40vw, 24vw" />
          </li>
        ))}
      </ul>

      <div className="mt-10 flex items-center gap-6">
        <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-forest/12" aria-hidden="true">
          <div
            className="absolute inset-y-0 left-0 w-1/4 rounded-full bg-forest transition-transform duration-300 ease-out"
            style={{ transform: `translateX(${progress * 300}%)` }}
          />
        </div>
        <div className="flex gap-2">
          <Magnetic strength={0.35}>
          <button type="button" className="icon-btn h-12 w-12 bg-white text-forest shadow-[inset_0_0_0_1px_rgb(25_43_36/0.12)] hover:bg-forest hover:text-canvas disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-forest" onClick={() => step(-1)} disabled={!canPrev} aria-label="Previous products">
            <ArrowLeft />
          </button>
          </Magnetic>
          <Magnetic strength={0.35}>
          <button type="button" className="icon-btn h-12 w-12 bg-forest text-canvas hover:bg-ink disabled:opacity-35" onClick={() => step(1)} disabled={!canNext} aria-label="Next products">
            <ArrowRight />
          </button>
          </Magnetic>
        </div>
      </div>
    </div>
  )
}
