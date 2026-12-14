import { AnimatedSection } from '../../components/motion/AnimatedSection'
import { SplitText } from '../../components/motion/SplitText'
import { PlantQuiz } from '../../components/quiz/PlantQuiz'
import { Img } from '../../components/ui/Img'
import { LogoMark } from '../../components/brand/Logo'

/** 06: Interactive plant finder inside a mint panel. */
export function PlantFinderSection() {
  return (
    <AnimatedSection className="py-[clamp(40px,6vw,96px)]" aria-labelledby="finder-title" id="finder">
      <div className="container-x">
        <div className="relative grid overflow-hidden rounded-[var(--radius-panel)] bg-mint lg:grid-cols-12">
          <div className="relative min-h-[300px] sm:min-h-[380px] lg:col-span-5 lg:min-h-0">
            <div className="frame absolute inset-0 !rounded-none" data-reveal="clip">
              <Img src="editorial/plant-finder" alt="Three plants of different sizes on a sunny window sill" sizes="(max-width: 1024px) 92vw, 40vw" position="50% 55%" />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/55 to-transparent p-6 sm:p-8">
              <div className="on-dark flex flex-wrap gap-2 text-canvas">
                {['5 questions', 'About 60 seconds', '3 matches'].map((t) => (
                  <span key={t} className="rounded-full bg-canvas/15 px-3 py-1.5 text-[0.76rem] font-semibold backdrop-blur-md">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <LogoMark className="animate-float absolute right-6 top-6 h-10 w-10 text-lime drop-shadow" />
          </div>
          <div className="p-6 sm:p-10 lg:col-span-7 lg:p-14 xl:p-16">
            <p className="eyebrow text-forest" data-reveal>
              N° 05 · Plant finder
            </p>
            <SplitText id="finder-title" className="text-h2 mt-4 max-w-[14ch]" text="Let's find your *perfect plant.*" />
            <p className="mt-4 max-w-lg text-ink/70" data-reveal>
              Tell us about your space and your routine. We will match you with three plants that will genuinely thrive there.
            </p>
            <div className="mt-10 border-t border-forest/15 pt-8" data-reveal>
              <PlantQuiz tone="mint" />
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
