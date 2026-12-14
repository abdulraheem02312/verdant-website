import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useSeo } from '../hooks/useSeo'
import { PageHeader } from '../components/layout/PageHeader'
import { AnimatedSection } from '../components/motion/AnimatedSection'
import { Img } from '../components/ui/Img'
import { NewsletterForm } from '../components/forms/NewsletterForm'
import { articles } from '../data/journal'

export default function JournalPage() {
  useSeo({ title: 'Journal', description: 'Plant-care guides, interior styling notes and stories from the VERDANT glasshouse.' })
  const [lead, ...rest] = articles
  return (
    <div className="pb-[clamp(72px,9vw,140px)]">
      <PageHeader
        eyebrow="The journal"
        title="Notes on *living with plants.*"
        intro={<p>Plain-language care guides, styling ideas and stories from our glasshouse. Written by the studio.</p>}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Journal' }]}
      />

      <AnimatedSection className="container-x mt-12 md:mt-16">
        <Link to={`/journal/${lead.slug}`} className="group grid overflow-hidden rounded-[var(--radius-panel)] bg-white md:grid-cols-12" data-reveal>
          <div className="frame zoom-on-hover aspect-[4/3] !rounded-none md:col-span-7 md:aspect-auto md:min-h-[460px]">
            <Img src={lead.image} alt={lead.alt} sizes="(max-width: 768px) 92vw, 56vw" priority />
          </div>
          <div className="flex flex-col justify-between gap-8 p-7 sm:p-10 md:col-span-5 lg:p-14">
            <div>
              <p className="eyebrow text-forest">
                {lead.category} · {lead.readTime}
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2rem,1.4rem+2vw,3.3rem)] leading-[1.04]">
                <span className="link-underline">{lead.title}</span>
              </h2>
              <p className="mt-4 text-moss-ink">{lead.dek}</p>
            </div>
            <span className="flex items-center justify-between text-[0.86rem] text-moss-ink">
              {lead.date}
              <span className="grid h-11 w-11 place-items-center rounded-full bg-forest text-canvas transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight size={18} />
              </span>
            </span>
          </div>
        </Link>

        <ul className="mt-14 grid gap-x-6 gap-y-14 md:grid-cols-3">
          {rest.map((a, i) => (
            <li key={a.slug} data-reveal data-delay={String(i * 0.08)}>
              <Link to={`/journal/${a.slug}`} className="group block">
                <div className={`frame zoom-on-hover ${i === 1 ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}>
                  <Img src={a.image} alt={a.alt} sizes="(max-width: 768px) 92vw, 30vw" position={a.position} />
                </div>
                <p className="eyebrow mt-5 text-moss-ink">
                  {a.category} · {a.readTime}
                </p>
                <h2 className="mt-2 font-serif text-[1.65rem] leading-tight">
                  <span className="link-underline">{a.title}</span>
                </h2>
                <p className="mt-2 text-[0.94rem] text-moss-ink">{a.dek}</p>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid items-center gap-8 rounded-[var(--radius-panel)] bg-mint p-7 sm:p-10 md:grid-cols-2 lg:p-14" data-reveal>
          <div>
            <p className="eyebrow text-forest">The letter</p>
            <p className="text-h3 mt-3">New guides, once a month.</p>
          </div>
          <NewsletterForm />
        </div>
      </AnimatedSection>
    </div>
  )
}
