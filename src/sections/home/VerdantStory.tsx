import { useGsap } from '../../animations/useGsap'
import { gsap } from '../../animations/gsap'
import { Img } from '../../components/ui/Img'
import { Button } from '../../components/ui/Button'
import { Magnetic } from '../../components/motion/Magnetic'

const values = [
  { title: 'Thoughtful selection', text: 'We would rather offer twenty plants we love than two hundred we do not.' },
  { title: 'Quality over quantity', text: 'Stoneware, stone and steel chosen to outlast trends and moves.' },
  { title: 'Beautiful everyday living', text: 'Plants belong in real homes, not just in photographs.' },
  { title: 'Greener spaces, for everyone', text: 'Honest advice so first-time plant owners succeed too.' },
]

/** 10: The VERDANT story: arched photograph, philosophy list and a root system that grows on scroll. */
export function VerdantStory() {
  const scope = useGsap<HTMLElement>((c, root) => {
    gsap.from('.vs-head .split-word', { yPercent: 115, rotate: 5, transformOrigin: '0% 100%', stagger: 0.06, duration: 1.2, scrollTrigger: { trigger: '.vs-head', start: 'top 85%', once: true } })
    gsap.fromTo('.vs-arch', { clipPath: 'inset(100% 0 0 0 round 999px 999px 0 0)' }, { clipPath: 'inset(0% 0 0 0 round 999px 999px 0 0)', duration: 1.6, ease: 'power3.inOut', scrollTrigger: { trigger: '.vs-arch', start: 'top 85%', once: true } })
    gsap.from('.vs-arch img', { scale: 1.25, duration: 2.2, scrollTrigger: { trigger: '.vs-arch', start: 'top 85%', once: true } })
    gsap.from('.vs-value', { y: 30, opacity: 0, stagger: 0.1, duration: 1, scrollTrigger: { trigger: '.vs-values', start: 'top 85%', once: true } })
    const roots = root.querySelectorAll<SVGPathElement>('.vs-root')
    roots.forEach((p) => {
      const len = p.getTotalLength()
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len })
    })
    gsap.to(roots, { strokeDashoffset: 0, stagger: 0.06, ease: 'none', scrollTrigger: { trigger: '.vs-roots', start: 'top 85%', end: 'bottom 45%', scrub: 1 } })
    gsap.from('.vs-seed', { scale: 0, transformOrigin: '50% 50%', duration: 0.8, ease: 'back.out(2)', scrollTrigger: { trigger: '.vs-roots', start: 'top 85%', once: true } })
    if (c.desktop) gsap.to('.vs-arch-inner', { yPercent: -7, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } })
  })

  return (
    <section ref={scope} className="section-y relative overflow-hidden bg-white" aria-labelledby="vs-title">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="relative mx-auto w-full max-w-[520px] lg:col-span-5 lg:mx-0">
          <div className="vs-arch relative aspect-[4/5] overflow-hidden rounded-t-full bg-mint">
            <div className="vs-arch-inner absolute inset-x-0 -top-[7%] -bottom-[7%]">
              <Img src="story/greenhouse-studio" alt="A sunlit glasshouse studio with a potting bench and plants" sizes="(max-width: 1024px) 90vw, 40vw" className="h-full w-full object-cover" />
            </div>
          </div>
          <p className="mt-4 text-[0.8rem] text-moss-ink">
            <span className="font-semibold text-ink">Fig. 05</span> The glasshouse, where every plant settles before it travels.
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p className="eyebrow text-forest">N° 09 · The VERDANT story</p>
          <h2 id="vs-title" className="vs-head text-h2 mt-4 max-w-[14ch]">
            {['Rooted', 'in', 'a', 'love', 'for'].map((w) => (
              <span key={w}>
                <span className="split-line">
                  <span className="split-word">{w}</span>
                </span>{' '}
              </span>
            ))}
            {['living', 'spaces.'].map((w) => (
              <span key={w}>
                <span className="split-line">
                  <span className="split-word italic text-forest">{w}</span>
                </span>{' '}
              </span>
            ))}
          </h2>

          <svg className="vs-roots mt-6 h-[70px] w-full max-w-[420px] text-forest/45" viewBox="0 0 420 70" fill="none" aria-hidden="true">
            <path className="vs-root" d="M6 6 H414" stroke="currentColor" strokeWidth="1.2" />
            <path className="vs-root" d="M210 6 C208 22 196 30 180 38 C160 48 140 50 120 62" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            <path className="vs-root" d="M210 6 C212 24 226 32 246 40 C268 48 286 54 300 66" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            <path className="vs-root" d="M210 6 C210 26 210 42 206 64" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            <path className="vs-root" d="M180 38 C176 46 170 52 160 56 M246 40 C252 48 260 52 272 54 M120 62 C108 62 96 58 86 52" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
            <circle className="vs-seed" cx="210" cy="6" r="5" fill="var(--color-lime)" stroke="var(--color-forest)" strokeWidth="1.2" />
          </svg>

          <p className="text-lead mt-6 max-w-xl text-ink/80">
            VERDANT grew out of a small glasshouse and a simple belief: that the spaces we live in shape how we feel, and that a few well-chosen plants can make any room feel more like home.
          </p>

          <ul className="vs-values mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {values.map((v, i) => (
              <li key={v.title} className="vs-value border-t border-ink/12 pt-5">
                <span className="eyebrow text-moss-ink">0{i + 1}</span>
                <p className="mt-2 font-serif text-[1.35rem] leading-tight">{v.title}</p>
                <p className="mt-1.5 text-[0.92rem] leading-relaxed text-moss-ink">{v.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Magnetic>
              <Button to="/our-story" variant="secondary">
                Read our story
              </Button>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  )
}
