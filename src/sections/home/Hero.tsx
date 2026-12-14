import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useGsap } from '../../animations/useGsap'
import { gsap, EASE, entryDelay } from '../../animations/gsap'
import { Img } from '../../components/ui/Img'
import { SplitText } from '../../components/motion/SplitText'
import { Button } from '../../components/ui/Button'
import { useMagnetic } from '../../hooks/useMagnetic'
import { productBySlug } from '../../data/products'
import { formatPrice } from '../../utils/format'

/**
 * Shoppable points on the hero photograph (desktop only). Positions are in image coordinates:
 * the layer below rebuilds the same object-cover box as the photo, so the pins stay on the plants
 * at every screen ratio.
 */
const hotspots = [
  { slug: 'olive-tree', x: '62%', y: '32%' },
  { slug: 'bird-of-paradise', x: '89%', y: '40%' },
]

export function Hero() {
  const magnetA = useMagnetic<HTMLDivElement>(0.22)
  const magnetB = useMagnetic<HTMLDivElement>(0.22)

  const scope = useGsap<HTMLElement>((c, root) => {
    const tl = gsap.timeline({ delay: 0.1 + entryDelay(root) })
    tl.fromTo(
      '.hero-media',
      { clipPath: c.desktop ? 'inset(7% 5% 7% 5% round 32px)' : 'inset(4% 4% 4% 4% round 24px)' },
      { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.7, ease: 'expo.inOut', clearProps: 'clipPath' },
    )
      .from('.hero-media img', { scale: 1.28, duration: 2.4, ease: 'expo.out' }, 0)
      .from('.hero-title .split-word', { yPercent: 115, rotate: 6, transformOrigin: '0% 100%', duration: 1.3, stagger: 0.065, ease: EASE.grow }, 0.6)
      .from('.hero-fade', { y: 26, opacity: 0, duration: 1.1, stagger: 0.1 }, 1.0)
      .from('.hero-hotspot', { scale: 0, opacity: 0, duration: 0.9, stagger: 0.15, ease: EASE.settle }, 1.5)

    // Parallax: the photograph drifts slower than the page, the copy lifts away.
    const st = { trigger: root, start: 'top top', end: 'bottom top', scrub: true }
    gsap.to('.hero-parallax', { yPercent: c.desktop ? 9 : 6, ease: 'none', scrollTrigger: st })
    gsap.to('.hero-content', { y: c.desktop ? -90 : -40, opacity: 0.15, ease: 'none', scrollTrigger: st })

    // Depth: on a desktop mouse the atrium shifts a few pixels against the pointer. The photo and the
    // hotspot layer share the same transform, so the pins stay on their plants.
    if (c.desktop && window.matchMedia('(pointer: fine)').matches) {
      const layers = gsap.utils.toArray<HTMLElement>('.hero-parallax', root)
      gsap.set(layers, { scale: 1.035 })
      const xTo = layers.map((l) => gsap.quickTo(l, 'x', { duration: 1.8, ease: 'power3.out' }))
      const yTo = layers.map((l) => gsap.quickTo(l, 'y', { duration: 1.8, ease: 'power3.out' }))
      const move = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5
        const ny = e.clientY / window.innerHeight - 0.5
        xTo.forEach((to) => to(nx * -22))
        yTo.forEach((to) => to(ny * -14))
      }
      root.addEventListener('pointermove', move)
      return () => root.removeEventListener('pointermove', move)
    }
  })

  return (
    <section ref={scope} className="on-dark relative h-[100svh] min-h-[620px] overflow-hidden bg-forest text-canvas md:min-h-[720px] 3xl:max-h-[1400px]" aria-labelledby="hero-title">
      <div className="hero-media absolute inset-0 overflow-hidden">
        <div className="hero-parallax absolute inset-x-0 -top-[11%] bottom-0">
          <Img src="hero/hero-sunlit-atrium" alt="A double-height living space with a sculptural olive tree and a bird of paradise in soft morning light" sizes="100vw" priority className="h-full w-full object-cover" position="60% 50%" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-ink/10" aria-hidden="true" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-ink/60 via-ink/15 via-45% to-transparent to-70% lg:block" aria-hidden="true" />
        {/* Top scrim keeps the transparent navbar legible over the sunlit wall. */}
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-ink/45 to-transparent" aria-hidden="true" />
      </div>

      {/* Hotspots: same box and parallax as the photo, then a 3:2 cover box matching object-position 60% 50%. */}
      <div className="hero-parallax pointer-events-none absolute inset-x-0 -top-[11%] bottom-0 hidden xl:block">
        <div className="absolute left-[60%] top-1/2 aspect-[3/2] min-h-full min-w-full -translate-x-[60%] -translate-y-1/2">
        {hotspots.map((h) => {
          const p = productBySlug(h.slug)!
          return (
            <div key={h.slug} className="hero-hotspot group pointer-events-auto absolute" style={{ left: h.x, top: h.y }}>
              <Link to={`/product/${p.slug}`} className="relative grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full" aria-label={`${p.name}, ${formatPrice(p.price)}. View product`}>
                <span className="animate-pulse-ring absolute inset-0 rounded-full bg-canvas/50" aria-hidden="true" />
                <span className="relative grid h-9 w-9 place-items-center rounded-full bg-canvas text-forest shadow-lg transition-transform duration-500 group-hover:rotate-90">
                  <Plus size={16} strokeWidth={2.4} />
                </span>
              </Link>
              <div className="pointer-events-none absolute right-8 top-1/2 w-56 -translate-y-1/2 translate-x-2 rounded-2xl bg-canvas p-2 pr-4 text-ink opacity-0 shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-focus-within:translate-x-0 group-focus-within:opacity-100 group-hover:translate-x-0 group-hover:opacity-100">
                <div className="flex items-center gap-3">
                  <div className="frame aspect-square w-14 shrink-0 !rounded-xl">
                    <Img src={p.image} alt="" sizes="56px" />
                  </div>
                  <div>
                    <p className="font-serif text-[1.05rem] leading-tight">{p.name}</p>
                    <p className="text-[0.82rem] text-moss-ink">{formatPrice(p.price)} · View</p>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
        </div>
      </div>

      <div className="hero-content container-x relative z-10 flex h-full flex-col justify-end pb-[clamp(36px,7vh,88px)]">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 xl:col-span-7">
            <p className="hero-fade eyebrow flex items-center gap-3 text-lime">
              <span className="h-px w-8 bg-lime" aria-hidden="true" />
              N° 01 · The Living Collection
            </p>
            <SplitText as="h1" id="hero-title" className="hero-title text-display mt-5 max-w-[11ch] text-canvas" emClassName="italic text-lime" text="Make room for a little more *nature.*" />
            <p className="hero-fade text-lead mt-6 max-w-[33rem] text-canvas/85">Thoughtfully chosen plants and timeless botanical pieces for spaces that feel more alive.</p>
            <div className="hero-fade mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <div ref={magnetA} className="w-full sm:w-auto">
                <Button to="/shop" variant="accent" block className="sm:w-auto">
                  Explore the collection
                </Button>
              </div>
              <div ref={magnetB} className="w-full sm:w-auto">
                <Button to="/plant-finder" variant="ghost-light" block className="sm:w-auto">
                  Find your plant
                </Button>
              </div>
            </div>
          </div>
          <div className="hidden items-end justify-end gap-10 lg:col-span-4 lg:flex xl:col-span-5">
            <p className="hero-fade max-w-[15rem] border-l border-canvas/30 pl-4 text-[0.8rem] leading-relaxed text-canvas/75">
              <span className="eyebrow mb-2 block text-[0.64rem] text-canvas">Fig. 01</span>A sunlit atrium, styled with an Olive Tree and a Bird of Paradise.
            </p>
            <div className="hero-fade flex flex-col items-center gap-3" aria-hidden="true">
              <span className="eyebrow text-[0.62rem] text-canvas/70 [writing-mode:vertical-rl]">Scroll</span>
              <span className="relative block h-16 w-px overflow-hidden bg-canvas/25">
                <span className="animate-scroll-dot absolute inset-x-0 top-0 h-6 bg-lime" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
