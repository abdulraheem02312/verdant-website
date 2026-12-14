import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useSeo } from '../hooks/useSeo'
import { articleBySlug, articles } from '../data/journal'
import { productBySlug } from '../data/products'
import { PageHeader } from '../components/layout/PageHeader'
import { AnimatedSection } from '../components/motion/AnimatedSection'
import { ProductCard } from '../components/product/ProductCard'
import { Img } from '../components/ui/Img'
import NotFoundPage from './NotFoundPage'

export default function ArticlePage() {
  const { slug = '' } = useParams()
  const article = articleBySlug(slug)
  useSeo({
    title: article ? article.title : 'Article not found',
    description: article ? article.dek : 'This article could not be found.',
    image: article ? `/images/${article.image}.webp` : undefined,
  })
  if (!article) return <NotFoundPage />

  const related = article.related.map((s) => productBySlug(s)).filter((p) => p !== undefined)
  const next = articles[(articles.findIndex((a) => a.slug === slug) + 1) % articles.length]

  return (
    <article className="pb-[clamp(72px,9vw,140px)]">
      <PageHeader
        eyebrow={`${article.category} · ${article.readTime}`}
        title={article.title}
        intro={<p>{article.dek}</p>}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Journal', to: '/journal' }, { label: article.title }]}
        image={{ src: article.image, alt: article.alt, position: article.position }}
      />

      <div className="container-x mt-12 grid gap-12 md:mt-16 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+28px)]">
            <p className="text-[0.86rem] text-moss-ink">Published {article.date}</p>
            <p className="mt-1 text-[0.86rem] text-moss-ink">By the VERDANT studio</p>
            <Link to="/journal" className="link-arrow mt-6 inline-flex items-center gap-2 text-[0.9rem] font-semibold text-forest">
              <ArrowLeft size={16} /> <span className="link-underline">All articles</span>
            </Link>
          </div>
        </aside>
        <div className="prose-verdant max-w-[42rem] lg:col-span-7">
          {article.body.map((block, i) =>
            block.type === 'p' ? (
              <p key={i} className={i === 0 ? 'first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[4.2rem] first-letter:leading-[0.8] first-letter:text-forest' : ''}>
                {block.text}
              </p>
            ) : block.type === 'h2' ? (
              <h2 key={i}>{block.text}</h2>
            ) : (
              <ul key={i}>
                {block.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            ),
          )}
          {slug === 'reading-the-light-in-your-home' && (
            <p>
              <Link to="/plant-finder" className="link-underline link-underline--static font-semibold text-forest">
                Take the plant finder
              </Link>
            </p>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <AnimatedSection className="container-x mt-20 md:mt-28" aria-labelledby="mentioned-title">
          <p className="eyebrow text-forest" data-reveal>
            Mentioned in this article
          </p>
          <h2 id="mentioned-title" className="text-h2 mt-3" data-reveal>
            Shop the <span className="italic">story.</span>
          </h2>
          <ul className="mt-10 grid gap-x-5 gap-y-12 min-[480px]:grid-cols-2 lg:grid-cols-3" data-reveal="stagger">
            {related.map((p) => (
              <li key={p!.slug}>
                <ProductCard product={p!} />
              </li>
            ))}
          </ul>
        </AnimatedSection>
      )}

      <AnimatedSection className="container-x mt-20 md:mt-28">
        <Link to={`/journal/${next.slug}`} className="on-dark group grid overflow-hidden rounded-[var(--radius-panel)] bg-forest text-canvas md:grid-cols-2" data-reveal>
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <p className="eyebrow text-lime">Read next</p>
            <p className="mt-4 font-serif text-[clamp(1.8rem,1.3rem+1.6vw,2.8rem)] leading-tight">
              <span className="link-underline">{next.title}</span>
            </p>
            <p className="mt-3 text-canvas/70">{next.dek}</p>
          </div>
          <div className="frame zoom-on-hover aspect-[16/10] !rounded-none md:aspect-auto md:min-h-[320px]">
            <Img src={next.image} alt={next.alt} sizes="(max-width: 768px) 92vw, 46vw" position={next.position} />
          </div>
        </Link>
      </AnimatedSection>
    </article>
  )
}
