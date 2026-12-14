import { useGsap } from '../../animations/useGsap'
import { gsap } from '../../animations/gsap'
import { Img } from '../../components/ui/Img'
import { CircleBadge } from '../../components/motion/CircleBadge'
import { LogoMark } from '../../components/brand/Logo'

const notes = [
  { n: '01', title: 'Chosen, not stocked', text: 'A tight edit of plants we would put in our own homes.' },
  { n: '02', title: 'Settled before they travel', text: 'Two quiet weeks in our glasshouse, then packed upright.' },
  { n: '03', title: 'Care that stays with you', text: 'A care card written for each plant, and a studio to ask.' },
]

/** 03: Editorial brand introduction with an inline image in the headline and a drawn stem. */
export function BrandIntro() {
  const scope = useGsap<HTMLElement>((c, root) => {
    const head = root.querySelector('.intro-head')!
    gsap.from(head.querySelectorAll('.split-word'), { yPercent: 115, rotate: 5, transformOrigin: '0% 100%', duration: 1.2, stagger: 0.06, scrollTrigger: { trigger: head, start: 'top 82%', once: true } })
    gsap.fromTo('.intro-pill', { width: '0.4em' }, { width: c.desktop ? '2.15em' : '1.7em', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: head, start: 'top 82%', once: true } })
    gsap.from('.intro-fade', { y: 34, opacity: 0, duration: 1.1, stagger: 0.12, scrollTrigger: { trigger: '.intro-body', start: 'top 85%', once: true } })
    gsap.fromTo('.intro-tall', { clipPath: 'inset(100% 0 0 0 round 0px)' }, { clipPath: 'inset(0% 0 0 0 round 0px)', duration: 1.5, ease: 'power3.inOut', scrollTrigger: { trigger: '.intro-tall', start: 'top 85%', once: true } })
    gsap.from('.intro-tall img', { scale: 1.25, duration: 2, scrollTrigger: { trigger: '.intro-tall', start: 'top 85%', once: true } })
    gsap.to('.intro-tall-inner', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.intro-tall', start: 'top bottom', end: 'bottom top', scrub: true } })
    gsap.to('.intro-badge', { y: c.desktop ? -80 : -30, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } })
    const stem = root.querySelector<SVGPathElement>('.intro-stem')
    if (stem) {
      const len = stem.getTotalLength()
      gsap.fromTo(stem, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: root, start: 'top 70%', end: 'bottom 60%', scrub: 1 } })
    }
  })

  return (
    <section ref={scope} className="section-y relative overflow-hidden" aria-labelledby="intro-title">
      <div className="container-x relative">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="eyebrow text-forest">N° 02 · The Studio</p>
          <p className="eyebrow text-moss-ink">Est. in a small glasshouse</p>
        </div>
        <span className="mt-6 block h-px w-full bg-ink/12" aria-hidden="true" />

        <h2 id="intro-title" className="intro-head text-h1 mt-12 max-w-[16ch] text-ink md:mt-16" aria-label="Life looks better in green.">
          <span aria-hidden="true">
            <span className="split-line">
              <span className="split-word">Life</span>
            </span>{' '}
            <span className="split-line">
              <span className="split-word">looks</span>
            </span>{' '}
            <span className="intro-pill relative mx-[0.08em] inline-block h-[0.78em] w-[1.7em] lg:w-[2.15em] translate-y-[0.06em] overflow-hidden rounded-full align-baseline">
              <Img src="editorial/leaf-macro" alt="" sizes="200px" className="absolute inset-0 h-full w-full object-cover" />
            </span>{' '}
            <span className="split-line">
              <span className="split-word">better</span>
            </span>{' '}
            <span className="split-line">
              <span className="split-word">in</span>
            </span>{' '}
            <span className="split-line">
              <span className="split-word italic text-forest">green.</span>
            </span>
          </span>
        </h2>

        <div className="intro-body mt-14 grid gap-12 md:mt-20 lg:grid-cols-12 lg:gap-8">
          <div className="relative lg:col-span-5 lg:col-start-1">
            <div className="intro-tall relative aspect-[4/5] overflow-hidden rounded-[var(--radius-panel)] bg-mint">
              <div className="intro-tall-inner absolute inset-x-0 -top-[6%] -bottom-[6%]">
                <Img src="editorial/morning-window" alt="A plant on a sunlit window sill behind a sheer linen curtain" sizes="(max-width: 1024px) 92vw, 40vw" className="h-full w-full object-cover" />
              </div>
            </div>
            <div className="intro-badge absolute -right-4 -top-10 w-28 text-forest sm:-right-10 sm:w-36 lg:-right-16 lg:w-40">
              <div className="rounded-full bg-canvas p-2">
                <CircleBadge markClassName="text-forest" />
              </div>
            </div>
            <p className="mt-4 text-[0.8rem] text-moss-ink">
              <span className="font-semibold text-ink">Fig. 02</span> Morning light, a linen curtain and one good plant.
            </p>
          </div>

          <div className="relative flex flex-col lg:col-span-6 lg:col-start-7 lg:justify-between lg:pb-11">
            <svg className="pointer-events-none absolute -left-[8.5rem] bottom-11 hidden h-[340px] w-[120px] text-forest/35 lg:block" viewBox="0 0 120 340" fill="none" aria-hidden="true">
              <path className="intro-stem" d="M60 338 C58 280 70 240 58 190 C48 150 66 110 60 70 C56 44 62 20 60 2 M58 190 C40 178 26 160 22 138 C44 140 56 160 58 190 M60 110 C78 100 92 82 96 60 C74 62 62 82 60 110" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            <p className="intro-fade max-w-[30ch] font-serif text-[clamp(1.55rem,1.1rem+1.25vw,2.45rem)] leading-[1.18] tracking-[-0.01em] text-ink">
              We started VERDANT because a room with plants simply feels different. Quieter. Softer. More alive. So we set out to make that feeling easy to bring home.
            </p>
            <p className="intro-fade mt-7 max-w-[34rem] text-moss-ink">
              Every plant is picked for its shape and character, settled in our glasshouse, and paired with planters and tools we actually use. No overwhelming catalogue, just pieces that will still look right in ten years.
            </p>
            <ul className="mt-12 grid lg:mt-14 gap-px overflow-hidden rounded-[var(--radius-card)] bg-ink/10 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {notes.map((n) => (
                <li key={n.n} className="intro-fade grid grid-cols-[3.4rem_1fr] gap-x-3 bg-canvas p-5 pr-6 sm:block sm:p-6 lg:grid lg:p-5 xl:block xl:p-6">
                  <span className="row-span-2 flex items-start gap-1.5 font-serif text-[1.9rem] leading-none text-forest sm:items-center sm:gap-2 lg:items-start xl:items-center">
                    {n.n}
                    <LogoMark className="h-4 w-4 text-lime" />
                  </span>
                  <p className="font-semibold text-ink sm:mt-4 lg:mt-0 xl:mt-4">{n.title}</p>
                  <p className="mt-1.5 text-[0.9rem] leading-relaxed text-moss-ink">{n.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
