import { useSeo } from '../hooks/useSeo'
import { PageHeader } from '../components/layout/PageHeader'
import { PlantQuiz } from '../components/quiz/PlantQuiz'
import { AnimatedSection } from '../components/motion/AnimatedSection'
import { Img } from '../components/ui/Img'
import { Button } from '../components/ui/Button'

const how = [
  { n: '01', title: 'Light first', text: 'We start with light because it decides almost everything else. A plant in the wrong light will never be truly happy.' },
  { n: '02', title: 'Your routine', text: 'Some plants forgive a missed week, some do not. We weigh your care time against each plant’s needs.' },
  { n: '03', title: 'Your room and pets', text: 'Size, humidity and pets narrow it down. If you have cats or dogs, only pet-friendly plants are suggested.' },
]

export default function PlantFinderPage() {
  useSeo({ title: 'Plant Finder', description: 'Answer five quick questions about light, care time, size, humidity and pets, and get three plant suggestions that suit your space.' })
  return (
    <div className="pb-[clamp(72px,9vw,140px)]">
      <PageHeader
        eyebrow="Plant finder"
        title="Let's find your *perfect plant.*"
        intro={<p>Five quick questions about your space and routine. We match your answers against each plant’s real needs, using simple, transparent rules.</p>}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Plant finder' }]}
      />
      <div className="container-x mt-12 md:mt-16">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-[var(--radius-panel)] bg-mint p-6 sm:p-10 lg:col-span-8 lg:p-14">
            <PlantQuiz tone="mint" />
          </div>
          <aside className="relative hidden overflow-hidden rounded-[var(--radius-panel)] lg:col-span-4 lg:block">
            <div className="frame absolute inset-0 !rounded-none">
              <Img src="editorial/morning-window" alt="A plant on a sunlit window sill behind a linen curtain" sizes="30vw" />
            </div>
            <div className="on-dark absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest/90 to-transparent p-8 text-canvas">
              <p className="eyebrow text-lime">Studio tip</p>
              <p className="mt-2 font-serif text-2xl leading-tight">Stand where the plant will live at midday. A crisp shadow means bright light.</p>
            </div>
          </aside>
        </div>
      </div>

      <AnimatedSection className="container-x mt-20 md:mt-28" aria-labelledby="how-title">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow text-forest" data-reveal>
              How the matching works
            </p>
            <h2 id="how-title" className="text-h2 mt-4" data-reveal>
              Simple rules, <span className="italic">honest</span> suggestions.
            </h2>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-ink/10 md:grid-cols-3 lg:col-span-8" data-reveal="stagger">
            {how.map((h) => (
              <li key={h.n} className="bg-canvas p-6 sm:p-8">
                <span className="font-serif text-3xl text-forest">{h.n}</span>
                <p className="mt-5 font-semibold">{h.title}</p>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-moss-ink">{h.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-4" data-reveal>
          <Button to="/shop/indoor-plants" variant="secondary">
            Browse all plants
          </Button>
          <Button to="/journal/reading-the-light-in-your-home" variant="primary">
            Learn to read your light
          </Button>
        </div>
      </AnimatedSection>
    </div>
  )
}
