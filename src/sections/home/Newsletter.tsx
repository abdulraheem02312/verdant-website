import { AnimatedSection } from '../../components/motion/AnimatedSection'
import { SplitText } from '../../components/motion/SplitText'
import { NewsletterForm } from '../../components/forms/NewsletterForm'
import { Img } from '../../components/ui/Img'
import { Sprig } from '../../components/motion/Sprig'

/** 13: Newsletter as a split panel: the letter on mint, a quiet leaf study beside it. */
export function Newsletter() {
  return (
    <AnimatedSection className="pb-[clamp(72px,9vw,150px)]" aria-labelledby="newsletter-title">
      <div className="container-x">
        <div className="grid overflow-hidden rounded-[var(--radius-panel)] bg-mint lg:grid-cols-12">
          <div className="relative px-6 py-14 sm:px-12 md:py-20 lg:col-span-7 lg:px-16 lg:py-24 xl:px-20">
            {/* "Good things grow here": a sprig grows beside the letter as it arrives. */}
            <Sprig className="absolute right-14 top-14 hidden h-56 w-32 text-forest xl:block" />
            <p className="eyebrow text-forest" data-reveal>
              N° 12 · The letter
            </p>
            <SplitText id="newsletter-title" className="text-h1 mt-5" text="Good things |*grow here.*" />
            <p className="text-lead mt-6 max-w-lg text-ink/70" data-reveal>
              Seasonal inspiration, plant-care notes and new arrivals, delivered to your inbox.
            </p>
            <div className="mt-9 max-w-xl" data-reveal>
              <NewsletterForm />
            </div>
          </div>
          <div className="frame relative min-h-[240px] !rounded-none sm:min-h-[320px] lg:col-span-5 lg:min-h-full" data-reveal="clip" data-clip="left" data-parallax="0.08">
            <Img src="editorial/fern-unfurl" alt="" sizes="(max-width: 1024px) 92vw, 38vw" position="62% 20%" />
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
