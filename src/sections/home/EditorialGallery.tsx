import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { AnimatedSection } from '../../components/motion/AnimatedSection'
import { SplitText } from '../../components/motion/SplitText'
import { ImageReveal } from '../../components/motion/ImageReveal'
import { editorialSpaces } from '../../data/content'
import { productBySlug } from '../../data/products'

/** 09: Magazine-style asymmetric gallery of styled spaces, each linking to the plant in it. */
export function EditorialGallery() {
  const [living, apartment, office, reading] = editorialSpaces
  const Caption = ({ s }: { s: (typeof editorialSpaces)[number] }) => {
    const p = productBySlug(s.product)!
    return (
      <div className="mt-4 flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
        <div className="min-w-0 flex-[1_1_9rem]">
          <p className="eyebrow text-[0.64rem] text-moss-ink">{s.caption}</p>
          <p className="mt-1.5 font-serif text-[1.3rem] leading-tight md:text-[1.45rem]">{s.title}</p>
        </div>
        <Link to={`/product/${p.slug}`} className="link-arrow group/l mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[0.8rem] font-semibold text-forest shadow-[inset_0_0_0_1px_rgb(25_43_36/0.1)] transition-colors hover:bg-forest hover:text-canvas">
          Shop the {s.shop} <ArrowUpRight size={14} />
        </Link>
      </div>
    )
  }

  return (
    <AnimatedSection className="section-y" aria-labelledby="edit-title">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow text-forest" data-reveal>
              N° 08 · The Edit
            </p>
            <SplitText id="edit-title" className="text-h2 mt-4 max-w-[13ch]" text="Spaces with a little more *soul.*" />
          </div>
          <p className="max-w-md text-moss-ink lg:col-span-4 lg:col-start-9" data-reveal>
            Four rooms from our studio notebook. Each one built around a single plant with presence, and a few quiet companions.
          </p>
        </div>

        <div className="mt-14 grid gap-x-6 gap-y-12 md:mt-20 md:grid-cols-12">
          <figure className="group md:col-span-7">
            <ImageReveal src={living.image} alt={living.alt} className="aspect-[4/3]" sizes="(max-width: 768px) 92vw, 56vw" parallax={0.1} />
            <figcaption>
              <Caption s={living} />
            </figcaption>
          </figure>
          <figure className="group md:col-span-4 md:col-start-9 md:mt-32">
            <ImageReveal src={apartment.image} alt={apartment.alt} className="aspect-[3/4]" sizes="(max-width: 768px) 92vw, 32vw" clip="down" parallax={0.16} />
            <figcaption>
              <Caption s={apartment} />
            </figcaption>
          </figure>
          <figure className="group md:col-span-4 md:col-start-2 md:-mt-10">
            <ImageReveal src={office.image} alt={office.alt} className="aspect-[4/5]" sizes="(max-width: 768px) 92vw, 32vw" clip="right" parallax={0.13} />
            <figcaption>
              <Caption s={office} />
            </figcaption>
          </figure>
          <div className="flex flex-col justify-end md:col-span-6 md:col-start-7 md:-mt-4">
            <blockquote className="mb-10 max-w-md md:mb-16" data-reveal>
              <p className="font-serif text-[clamp(1.5rem,1.2rem+1vw,2.2rem)] italic leading-snug text-forest">“Give one plant the room it deserves, and the whole space slows down.”</p>
              <footer className="eyebrow mt-4 text-moss-ink">From the VERDANT studio notebook</footer>
            </blockquote>
            <figure className="group">
              <ImageReveal src={reading.image} alt={reading.alt} className="aspect-[16/11]" sizes="(max-width: 768px) 92vw, 48vw" clip="left" parallax={0.08} />
              <figcaption>
                <Caption s={reading} />
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
