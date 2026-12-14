import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { SplitText } from '../motion/SplitText'
import { useGsap } from '../../animations/useGsap'
import { gsap, EASE, entryDelay } from '../../animations/gsap'
import { Img } from '../ui/Img'

type Crumb = { label: string; to?: string }

type Props = {
  eyebrow: string
  title: string
  intro?: ReactNode
  crumbs?: Crumb[]
  image?: { src: string; alt: string; position?: string }
  children?: ReactNode
}

/** Inner-page header: breadcrumbs, eyebrow, split headline and an optional image band. */
export function PageHeader({ eyebrow, title, intro, crumbs, image, children }: Props) {
  const scope = useGsap<HTMLElement>((_c, root) => {
    const tl = gsap.timeline({ delay: 0.05 + entryDelay(root) })
    tl.from('.ph-fade', { y: 18, opacity: 0, duration: 0.9, stagger: 0.08 })
      .from('.ph-title .split-word', { yPercent: 115, rotate: 5, transformOrigin: '0% 100%', duration: 1.2, stagger: 0.055, ease: EASE.grow }, 0.1)
      .from('.ph-intro', { y: 20, opacity: 0, duration: 1 }, 0.45)
    if (root.querySelector('.ph-image')) {
      tl.fromTo('.ph-image', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'power3.inOut', clearProps: 'clipPath' }, 0.25).from('.ph-image img', { scale: 1.2, duration: 1.8 }, 0.3)
    }
  })

  return (
    <header ref={scope} className="pt-[calc(var(--header-h)+var(--announce-h)+clamp(28px,5vw,72px))]">
      <div className="container-x">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="ph-fade">
            <ol className="flex flex-wrap items-center gap-1.5 text-[0.8rem] text-moss-ink">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {c.to ? (
                    <Link to={c.to} className="link-underline hover:text-ink">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-ink">
                      {c.label}
                    </span>
                  )}
                  {i < crumbs.length - 1 && <ChevronRight size={13} aria-hidden="true" />}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="ph-fade eyebrow text-forest">{eyebrow}</p>
            <SplitText as="h1" className="ph-title text-h1 mt-4 max-w-[16ch]" text={title} />
          </div>
          {intro && <div className="ph-intro max-w-md text-moss-ink lg:col-span-4 lg:pb-3">{intro}</div>}
        </div>
        {children}
      </div>
      {image && (
        <div className="container-x mt-10 md:mt-14">
          <div className="ph-image frame aspect-[16/10] !rounded-[var(--radius-panel)] sm:aspect-[21/9]">
            <Img src={image.src} alt={image.alt} sizes="100vw" priority position={image.position} />
          </div>
        </div>
      )}
    </header>
  )
}
