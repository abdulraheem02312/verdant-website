import { useGsap } from '../../animations/useGsap'
import { gsap } from '../../animations/gsap'
import { Img } from '../../components/ui/Img'

/**
 * 07: Cinematic storytelling. On desktop the photograph starts as an inset card and opens to
 * full bleed as you scroll (pinned), while the two lines of copy arrive in turn.
 * On smaller screens it is a simple full-width image with light parallax.
 */
export function Storytelling() {
  const scope = useGsap<HTMLElement>((c, root) => {
    if (c.desktop) {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: 'top top', end: '+=120%', scrub: 0.8, pin: true, anticipatePin: 1 },
      })
      tl.fromTo('.story-frame', { clipPath: 'inset(14% 20% 14% 20% round 36px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', duration: 1 })
        .fromTo('.story-frame img', { scale: 1.18 }, { scale: 1, ease: 'none', duration: 1 }, 0)
        .from('.story-line-1 .split-word', { yPercent: 120, stagger: 0.05, duration: 0.35, ease: 'power3.out' }, 0.25)
        .from('.story-line-2 .split-word', { yPercent: 120, stagger: 0.05, duration: 0.35, ease: 'power3.out' }, 0.5)
        .from('.story-copy', { opacity: 0, y: 24, duration: 0.3 }, 0.7)
        .to('.story-shade', { opacity: 1, duration: 0.5 }, 0.3)
    } else {
      gsap.fromTo('.story-frame img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.from('.story-line-1 .split-word, .story-line-2 .split-word', { yPercent: 120, stagger: 0.05, duration: 1.1, scrollTrigger: { trigger: root, start: 'top 70%', once: true } })
    }
  })

  const words = (text: string, italic = false) =>
    text.split(' ').map((w, i, arr) => (
      <span key={i}>
        <span className="split-line">
          <span className={`split-word ${italic ? 'italic text-lime' : ''}`}>{w}</span>
        </span>
        {i < arr.length - 1 ? ' ' : ''}
      </span>
    ))

  // The wrapper div keeps React's DOM parent stable while GSAP adds its pin spacer.
  return (
    <div>
    <section ref={scope} className="on-dark relative h-[100svh] min-h-[600px] overflow-hidden bg-forest text-canvas" aria-labelledby="story-title">
      <div className="story-frame absolute inset-0 overflow-hidden">
        <Img src="story/cinematic-room" alt="A calm room with tall plants in soft morning light" sizes="100vw" className="absolute inset-0 h-full w-full object-cover" />
        <div className="story-shade absolute inset-0 bg-gradient-to-t from-forest via-forest/45 to-ink/20 lg:opacity-60" aria-hidden="true" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-ink/70 via-ink/25 to-transparent lg:block" aria-hidden="true" />
      </div>
      <div className="container-x relative flex h-full flex-col justify-end pb-[clamp(40px,9vh,110px)]">
        <p className="eyebrow mb-6 text-lime">N° 06 · A way of living</p>
        <h2 id="story-title" className="text-display max-w-[14ch]">
          <span className="story-line-1 block">{words('Not just plants.')}</span>
          <span className="story-line-2 block">{words('A different way to live.', true)}</span>
        </h2>
        <div className="story-copy mt-8 grid gap-6 md:grid-cols-2 lg:max-w-4xl">
          <p className="text-lead text-canvas/85">A plant changes the pace of a room. It asks you to notice the light, to slow down for a minute each morning, to care for something that quietly grows back.</p>
          <p className="text-canvas/70">That is the part we love most. Not the shopping, but the small daily ritual that follows: turning a pot towards the sun, wiping a leaf, watching a new one unfurl.</p>
        </div>
      </div>
    </section>
    </div>
  )
}
