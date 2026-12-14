import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Info } from 'lucide-react'
import { AnimatedSection } from '../../components/motion/AnimatedSection'
import { SplitText } from '../../components/motion/SplitText'
import { Stars } from '../../components/ui/Stars'
import { Img } from '../../components/ui/Img'
import { sampleReviews } from '../../data/content'
import { productBySlug } from '../../data/products'
import { pad2 } from '../../utils/format'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { Magnetic } from '../../components/motion/Magnetic'

/** 11: Testimonial slider. Reviews are clearly labelled as fictional samples. */
export function Reviews() {
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const r = sampleReviews[i]
  const p = productBySlug(r.product)!
  const n = sampleReviews.length

  const go = (d: 1 | -1) => {
    setDir(d)
    setI((x) => (x + d + n) % n)
  }

  useEffect(() => {
    if (paused || reduce) return
    const t = window.setTimeout(() => go(1), 7000)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, paused, reduce])

  return (
    <AnimatedSection className="section-y bg-mint" aria-labelledby="reviews-title">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow text-forest" data-reveal>
            N° 10 · Reviews
          </p>
          <SplitText id="reviews-title" className="text-h2 mt-4 max-w-[12ch]" text="A little love from our *community.*" />
          <p className="mt-6 inline-flex items-start gap-2 rounded-2xl bg-canvas/70 px-4 py-3 text-[0.84rem] leading-snug text-ink/80" data-reveal>
            <Info size={16} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
            Sample reviews, written for this demo store. They are not from real customers.
          </p>
        </div>

        <div
          className="relative lg:col-span-7 lg:col-start-6"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          data-reveal
        >
          <div className="relative min-h-[380px] overflow-hidden rounded-[var(--radius-panel)] bg-canvas p-7 sm:min-h-[360px] sm:p-12" aria-roledescription="carousel" aria-label="Sample reviews">
            <span className="pointer-events-none absolute right-6 top-0 select-none font-serif text-[9rem] leading-[0.9] text-mint sm:right-10 sm:text-[11rem]" aria-hidden="true">
              ”
            </span>
            <AnimatePresence mode="wait" custom={dir} initial={false}>
              <motion.figure
                key={i}
                custom={dir}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 30 }),
                  center: { opacity: 1, x: 0 },
                  exit: (d: number) => ({ opacity: 0, x: d * -30 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex h-full flex-col"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}`}
              >
                <Stars rating={r.rating} size={16} />
                <blockquote className="mt-6 font-serif text-[clamp(1.45rem,1.1rem+1.3vw,2.3rem)] leading-[1.25] text-ink">“{r.text}”</blockquote>
                <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-5 sm:mt-10">
                  <span className="flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-forest font-semibold tracking-wide text-lime" aria-hidden="true">
                      {r.initials}
                    </span>
                    <span>
                      <span className="block font-semibold">{r.name}</span>
                      <span className="text-[0.82rem] text-moss-ink">Sample reviewer</span>
                    </span>
                  </span>
                  <Link to={`/product/${p.slug}`} className="group flex items-center gap-3 rounded-2xl bg-white p-2 pr-4 shadow-[inset_0_0_0_1px_rgb(25_43_36/0.08)] transition-colors hover:bg-mint">
                    <span className="frame aspect-square w-11 !rounded-xl">
                      <Img src={p.image} alt="" sizes="44px" />
                    </span>
                    <span className="text-[0.82rem] leading-tight">
                      <span className="block text-moss-ink">Purchased</span>
                      <span className="link-underline font-semibold">{p.name}</span>
                    </span>
                  </Link>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <p className="font-serif text-xl tabular-nums text-forest" aria-live="polite">
              {pad2(i + 1)} <span className="text-moss-ink">/ {pad2(n)}</span>
            </p>
            <div className="flex items-center gap-4">
              <div className="hidden gap-1.5 sm:flex" aria-hidden="true">
                {sampleReviews.map((_, k) => (
                  <span key={k} className={`h-1.5 rounded-full transition-all duration-500 ${k === i ? 'w-8 bg-forest' : 'w-1.5 bg-forest/25'}`} />
                ))}
              </div>
              <Magnetic strength={0.35}>
              <button type="button" className="icon-btn h-12 w-12 bg-canvas text-forest hover:bg-forest hover:text-canvas" onClick={() => go(-1)} aria-label="Previous review">
                <ArrowLeft />
              </button>
              </Magnetic>
              <Magnetic strength={0.35}>
              <button type="button" className="icon-btn h-12 w-12 bg-forest text-canvas hover:bg-ink" onClick={() => go(1)} aria-label="Next review">
                <ArrowRight />
              </button>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
