import { useGsap } from '../../animations/useGsap'
import { gsap } from '../../animations/gsap'
import { Img } from '../../components/ui/Img'
import { Button } from '../../components/ui/Button'
import { Magnetic } from '../../components/motion/Magnetic'

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

function ChooseArt() {
  return (
    <svg viewBox="0 0 160 120" className="h-full w-full" aria-hidden="true">
      <path className="draw" d="M58 104 h44 l-5 -26 h-34 z" {...stroke} />
      <path className="draw" d="M80 78 V40" {...stroke} />
      <path className="draw" d="M80 60 C64 58 56 46 56 34 C70 34 80 44 80 60" {...stroke} />
      <path className="draw" d="M80 48 C94 46 104 36 104 22 C90 22 80 32 80 48" {...stroke} />
      <path className="draw" d="M108 70 l18 -10 l8 14 l-18 10 z" {...stroke} />
      <circle className="draw" cx="114" cy="72" r="2" {...stroke} />
      <path className="draw" d="M100 74 C104 72 106 72 110 72" {...stroke} />
    </svg>
  )
}

function PlaceArt() {
  return (
    <svg viewBox="0 0 160 120" className="h-full w-full" aria-hidden="true">
      <path className="draw" d="M30 100 V20 h70 v80" {...stroke} />
      <path className="draw" d="M65 20 v80 M30 60 h70" {...stroke} />
      <path className="draw" d="M22 100 h88" {...stroke} />
      <circle className="draw" cx="128" cy="30" r="9" {...stroke} />
      <path className="draw" d="M128 12 v-4 M128 52 v-4 M110 30 h-4 M150 30 h-4 M115 17 l-3 -3 M144 46 l-3 -3 M141 17 l3 -3" {...stroke} />
      <path className="draw" d="M112 40 L84 70" {...stroke} strokeDasharray="2 5" />
      <path className="draw" d="M74 100 h20 l-3 -14 h-14 z" {...stroke} />
      <path className="draw" d="M84 86 C84 76 88 70 96 66 M84 86 C82 78 76 74 70 74" {...stroke} />
    </svg>
  )
}

function GrowArt() {
  return (
    <svg viewBox="0 0 160 120" className="h-full w-full" aria-hidden="true">
      <path className="draw" d="M14 104 h132" {...stroke} />
      <path className="draw" d="M24 104 h16 l-2 -10 h-12 z M32 94 v-8 M32 88 c-5 0 -7 -3 -7 -6 c4 0 7 2 7 6" {...stroke} />
      <path className="draw" d="M64 104 h20 l-2.5 -12 h-15 z M74 92 v-22 M74 80 c-8 -1 -11 -6 -11 -11 c7 0 11 4 11 11 M74 72 c8 -1 11 -6 11 -11 c-7 0 -11 4 -11 11" {...stroke} />
      <path className="draw" d="M108 104 h26 l-3 -14 h-20 z M121 90 v-48 M121 74 c-11 -1 -15 -8 -15 -15 c9 0 15 6 15 15 M121 60 c11 -1 15 -8 15 -15 c-9 0 -15 6 -15 15 M121 46 c-7 -2 -9 -7 -8 -12 c6 1 8 5 8 12" {...stroke} />
      <path className="draw" d="M30 66 C52 40 84 28 104 26" {...stroke} strokeDasharray="2 5" />
      <path className="draw" d="M98 22 l7 4 l-6 5" {...stroke} />
    </svg>
  )
}

const steps = [
  { n: '01', title: 'Choose your plant', text: 'Start with your space, not a trend. Our plant finder and care notes help you pick a plant that will genuinely thrive where you live.', Art: ChooseArt },
  { n: '02', title: 'Find its perfect place', text: 'Light is everything. Each plant arrives with a care card that tells you exactly where it will be happiest and what to watch for.', Art: PlaceArt },
  { n: '03', title: 'Watch it grow', text: 'Water when the soil asks, turn it towards the light, and enjoy the slow reward of a new leaf. Our studio is here if you have questions.', Art: GrowArt },
]

/** 08: Plant care journey on forest green: sticky intro, three illustrated steps, a line that grows. */
export function CareJourney() {
  const scope = useGsap<HTMLElement>((c, root) => {
    gsap.from('.care-head .split-word', { yPercent: 115, rotate: 5, transformOrigin: '0% 100%', stagger: 0.06, duration: 1.2, scrollTrigger: { trigger: '.care-head', start: 'top 85%', once: true } })
    gsap.fromTo('.care-photo', { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.5, ease: 'power3.inOut', scrollTrigger: { trigger: '.care-photo', start: 'top 85%', once: true } })
    gsap.fromTo('.care-line-fill', { scaleY: 0 }, { scaleY: 1, ease: 'none', transformOrigin: '50% 0%', scrollTrigger: { trigger: '.care-steps', start: 'top 70%', end: 'bottom 70%', scrub: true } })
    root.querySelectorAll<HTMLElement>('.care-step').forEach((step) => {
      const paths = step.querySelectorAll<SVGGeometryElement>('.draw')
      paths.forEach((p) => {
        const len = p.getTotalLength()
        gsap.set(p, { strokeDasharray: p.getAttribute('stroke-dasharray') ?? len, strokeDashoffset: p.getAttribute('stroke-dasharray') ? 0 : len })
      })
      const tl = gsap.timeline({ scrollTrigger: { trigger: step, start: 'top 78%', once: true } })
      tl.from(step.querySelector('.care-num'), { scale: 0.4, opacity: 0, duration: 0.8, ease: 'back.out(2)' })
        .to(Array.from(paths).filter((p) => !p.getAttribute('stroke-dasharray')), { strokeDashoffset: 0, duration: 1.6, stagger: 0.08, ease: 'power2.inOut' }, 0.1)
        .from(step.querySelectorAll('.care-text > *'), { y: 22, opacity: 0, stagger: 0.08, duration: 0.9 }, 0.2)
    })
    if (c.desktop) {
      gsap.to('.care-photo img', { yPercent: -6, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } })
    }
  })

  return (
    <section ref={scope} className="on-dark section-y relative bg-forest text-canvas" aria-labelledby="care-title">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+40px)]">
            <p className="eyebrow text-lime">N° 07 · Plant care journey</p>
            <h2 id="care-title" className="care-head text-h2 mt-4 max-w-[13ch]">
              {'Growing something beautiful'.split(' ').map((w, i) => (
                <span key={i}>
                  <span className="split-line">
                    <span className="split-word">{w}</span>
                  </span>{' '}
                </span>
              ))}
              {'starts here.'.split(' ').map((w, i) => (
                <span key={`b${i}`}>
                  <span className="split-line">
                    <span className="split-word italic text-lime">{w}</span>
                  </span>{' '}
                </span>
              ))}
            </h2>
            <div className="care-photo frame mt-10 aspect-[4/3] !rounded-[var(--radius-panel)] lg:aspect-[5/4]">
              <Img src="story/care-hands" alt="Hands gently repotting a plant on a wooden workbench" sizes="(max-width: 1024px) 92vw, 38vw" className="!-top-[6%] !h-[112%]" />
            </div>
            <div className="mt-8 hidden lg:block">
              <Magnetic>
                <Button to="/journal" variant="accent">
                  Read the care guides
                </Button>
              </Magnetic>
            </div>
          </div>
        </div>

        <ol className="care-steps relative lg:col-span-6 lg:col-start-7">
          <span className="absolute bottom-10 left-[27px] top-10 w-px bg-canvas/15 sm:left-[35px]" aria-hidden="true">
            <span className="care-line-fill absolute inset-0 bg-lime" />
          </span>
          {steps.map(({ n, title, text, Art }) => (
            <li key={n} className="care-step relative grid grid-cols-[56px_1fr] gap-5 pb-16 last:pb-0 sm:grid-cols-[72px_1fr] sm:gap-8 lg:pb-24">
              <span className="care-num relative z-10 grid h-14 w-14 place-items-center rounded-full bg-lime font-serif text-xl text-forest sm:h-[72px] sm:w-[72px] sm:text-2xl">{n}</span>
              <div>
                <div className="h-[130px] w-full max-w-[260px] text-lime sm:h-[150px]">
                  <Art />
                </div>
                <div className="care-text mt-4">
                  <h3 className="font-serif text-[clamp(1.7rem,1.3rem+1.4vw,2.6rem)] leading-tight">{title}</h3>
                  <p className="mt-3 max-w-md text-canvas/75">{text}</p>
                </div>
              </div>
            </li>
          ))}
          <li className="mt-12 lg:hidden">
            <Button to="/journal" variant="accent">
              Read the care guides
            </Button>
          </li>
        </ol>
      </div>
    </section>
  )
}
