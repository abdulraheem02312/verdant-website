import { useSeo } from '../hooks/useSeo'
import { PageHeader } from '../components/layout/PageHeader'
import { AnimatedSection } from '../components/motion/AnimatedSection'
import { ImageReveal } from '../components/motion/ImageReveal'
import { SplitText } from '../components/motion/SplitText'
import { CircleBadge } from '../components/motion/CircleBadge'
import { Button } from '../components/ui/Button'

const chapters = [
  { year: 'Chapter 01', title: 'A glasshouse and a hunch', text: 'VERDANT began with a rented glasshouse and a simple hunch: people did not need more plants, they needed the right plant, in the right place, with honest advice.' },
  { year: 'Chapter 02', title: 'Editing, not stocking', text: 'Instead of a huge catalogue, we chose a small collection of plants with real character, and planters we would happily live with for a decade.' },
  { year: 'Chapter 03', title: 'Two weeks of settling', text: 'We noticed plants struggled after long journeys, so every plant now rests in our glasshouse before it travels. Fewer dropped leaves, happier homes.' },
  { year: 'Chapter 04', title: 'Care that continues', text: 'Each plant ships with a care card written for it, and our journal and plant finder keep the advice simple, clear and free.' },
]

const principles = [
  { title: 'Chosen with intent', text: 'Shape, character and how a plant behaves in a real home matter more to us than novelty.' },
  { title: 'Made to last', text: 'Stoneware, natural stone and powder-coated steel. Pieces that age well rather than date.' },
  { title: 'Honest advice', text: 'If a plant will not suit your space, we will say so, and suggest one that will.' },
  { title: 'Lighter footprint', text: 'Recycled paper packaging and peat-free potting mixes wherever we can.' },
]

export default function OurStoryPage() {
  useSeo({ title: 'Our Story', description: 'VERDANT grew from a small glasshouse and a belief that well-chosen plants make any room feel more like home.' })
  return (
    <div className="pb-[clamp(72px,9vw,140px)]">
      <PageHeader
        eyebrow="Our story"
        title="Rooted in a love for *living spaces.*"
        intro={<p>VERDANT is a botanical lifestyle studio. We choose sculptural plants and timeless pieces, and help people bring a little more nature home.</p>}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Our story' }]}
        image={{ src: 'story/glasshouse-wide', alt: 'A sunlit glasshouse studio with a long oak potting bench, terracotta pots and hanging ferns' }}
      />

      <AnimatedSection className="container-x section-y" aria-labelledby="belief-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-forest" data-reveal>
              What we believe
            </p>
            <SplitText id="belief-title" className="text-h2 mt-4" text="A room with plants simply *feels different.*" />
            <div className="mt-10 w-36 text-forest" data-reveal>
              <CircleBadge markClassName="text-forest" />
            </div>
          </div>
          <div className="space-y-6 text-lead text-ink/80 lg:col-span-6 lg:col-start-7" data-reveal="stagger">
            <p>It is quieter. Softer. It changes the way light falls across a floor, and the way you feel when you walk in at the end of a day.</p>
            <p>We started VERDANT to make that feeling easy to bring home. Not with a huge catalogue or complicated care regimes, but with a small edit of plants that genuinely thrive indoors, paired with planters and tools we use ourselves.</p>
            <p className="text-moss-ink">Everything we sell is chosen by our small studio team. If we would not put it in our own homes, it does not make it into the collection.</p>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-forest text-canvas section-y" aria-labelledby="chapters-title">
        <div className="on-dark container-x">
          <p className="eyebrow text-lime" data-reveal>
            How we grew
          </p>
          <h2 id="chapters-title" className="text-h2 mt-4 max-w-[16ch]" data-reveal>
            Four chapters, one <span className="italic text-lime">glasshouse.</span>
          </h2>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[var(--radius-panel)] bg-canvas/10 md:grid-cols-2 xl:grid-cols-4" data-reveal="stagger">
            {chapters.map((c) => (
              <li key={c.title} className="bg-forest p-7 sm:p-9">
                <span className="eyebrow text-lime">{c.year}</span>
                <p className="mt-6 font-serif text-[1.7rem] leading-tight">{c.title}</p>
                <p className="mt-3 text-[0.94rem] leading-relaxed text-canvas/70">{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </AnimatedSection>

      <AnimatedSection className="container-x section-y" aria-labelledby="principles-title">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <ImageReveal src="story/propagation" alt="Plant cuttings rooting in glass jars of water on a sunlit oak shelf" className="aspect-[3/4]" sizes="(max-width: 1024px) 45vw, 25vw" />
            <ImageReveal src="story/packing-bench" alt="Hands wrapping a potted pothos in kraft paper and twine on a packing bench" className="mt-16 aspect-[3/4]" sizes="(max-width: 1024px) 45vw, 25vw" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="eyebrow text-forest" data-reveal>
              Our principles
            </p>
            <h2 id="principles-title" className="text-h2 mt-4" data-reveal>
              Quality over <span className="italic">quantity.</span>
            </h2>
            <ul className="mt-10 space-y-7" data-reveal="stagger">
              {principles.map((p, i) => (
                <li key={p.title} className="grid grid-cols-[48px_1fr] gap-4 border-t border-ink/10 pt-6">
                  <span className="font-serif text-2xl text-forest">0{i + 1}</span>
                  <span>
                    <span className="block font-semibold">{p.title}</span>
                    <span className="mt-1 block text-[0.94rem] leading-relaxed text-moss-ink">{p.text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3" data-reveal>
              <Button to="/shop">Explore the collection</Button>
              <Button to="/contact" variant="secondary">
                Visit the studio
              </Button>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}
