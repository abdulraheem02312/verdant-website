import { useRef, useState, type PointerEvent as RPointerEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Img } from '../ui/Img'

type Props = { images: { src: string; alt: string }[]; name: string }

/** Large product gallery with thumbnails, swipe on touch, arrow keys and a hover zoom lens on desktop. */
export function ProductGallery({ images, name }: Props) {
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null)
  const touch = useRef<number | null>(null)
  const n = images.length

  const go = (to: number) => {
    setDir(to > i ? 1 : -1)
    setI((to + n) % n)
  }

  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
  }

  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row">
      <ul className="no-scrollbar flex gap-3 overflow-x-auto md:w-24 md:flex-col md:overflow-visible" aria-label={`${name} images`}>
        {images.map((img, k) => (
          <li key={img.src} className="shrink-0">
            <button
              type="button"
              onClick={() => go(k)}
              aria-label={`Show image ${k + 1} of ${n}`}
              aria-current={k === i}
              className={`frame block aspect-[4/5] w-20 !rounded-2xl transition-all duration-500 md:w-full ${k === i ? 'ring-2 ring-forest ring-offset-2 ring-offset-canvas' : 'opacity-70 hover:opacity-100'}`}
            >
              <Img src={img.src} alt="" sizes="96px" />
            </button>
          </li>
        ))}
      </ul>

      <div
        className="frame relative aspect-[4/5] flex-1 !rounded-[var(--radius-panel)] [@media(pointer:fine)]:cursor-zoom-in"
        onPointerMove={onMove}
        onPointerLeave={() => setZoom(null)}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touch.current === null) return
          const dx = e.changedTouches[0].clientX - touch.current
          if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1)
          touch.current = null
        }}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label={`${name} image ${i + 1} of ${n}. Use left and right arrow keys to change image.`}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(i + 1)
          if (e.key === 'ArrowLeft') go(i - 1)
        }}
      >
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={i}
            className="absolute inset-0"
            custom={dir}
            variants={{ enter: (d: number) => ({ opacity: 0, x: `${d * 6}%`, scale: 1.04 }), center: { opacity: 1, x: 0, scale: 1 }, exit: { opacity: 0 } }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="absolute inset-0 transition-transform duration-300 ease-out"
              style={zoom ? { transform: 'scale(1.6)', transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
            >
              <Img src={images[i].src} alt={images[i].alt} sizes="(max-width: 1024px) 92vw, 50vw" priority={i === 0} className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <span className="rounded-full bg-canvas/85 px-3 py-1.5 text-[0.78rem] font-semibold tabular-nums backdrop-blur">
            {i + 1} / {n}
          </span>
          <span className="flex gap-2">
            <button type="button" onClick={() => go(i - 1)} className="icon-btn bg-canvas/90 text-forest backdrop-blur hover:bg-canvas" aria-label="Previous image">
              <ChevronLeft />
            </button>
            <button type="button" onClick={() => go(i + 1)} className="icon-btn bg-canvas/90 text-forest backdrop-blur hover:bg-canvas" aria-label="Next image">
              <ChevronRight />
            </button>
          </span>
        </div>
      </div>
    </div>
  )
}
