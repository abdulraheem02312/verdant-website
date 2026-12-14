import { useGsap } from '../../animations/useGsap'
import { gsap, EASE } from '../../animations/gsap'

/** Leaves along the stem: position, angle and size. Every leaf is drawn from its base at (0, 0). */
const leaves = [
  { x: 61, y: 172, r: -152, s: 1 },
  { x: 65, y: 142, r: -32, s: 1.05 },
  { x: 60, y: 104, r: -150, s: 0.9 },
  { x: 62, y: 70, r: -28, s: 0.85 },
  { x: 64, y: 40, r: -140, s: 0.62 },
]
const LEAF = 'M0 0 C 12 -12, 34 -12, 48 0 C 34 12, 12 12, 0 0 Z'
const VEIN = 'M3 0 H 40'

/**
 * A botanical sprig that grows when it scrolls into view: the stem draws upward, each leaf opens
 * from its base as the stem reaches it, then the whole sprig sways slowly while it is on screen.
 * Decorative only; with reduced motion it simply sits there, fully grown.
 */
export function Sprig({ className = '' }: { className?: string }) {
  const scope = useGsap<HTMLDivElement>((_c, root) => {
    const stem = root.querySelector<SVGPathElement>('.sprig-stem')!
    const len = stem.getTotalLength()
    const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 85%', once: true } })
    tl.fromTo(stem, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' })
    root.querySelectorAll<SVGGElement>('.sprig-leaf').forEach((leaf, i) => {
      // Leaves open in order from the bottom, timed to the stem passing them.
      tl.from(leaf, { scale: 0, rotate: -25, transformOrigin: '0% 50%', duration: 1.1, ease: EASE.settle }, 0.35 + i * 0.26)
    })
    tl.from('.sprig-bud', { scale: 0, transformOrigin: '50% 100%', duration: 0.8, ease: EASE.settle }, '-=0.5')
    gsap.to(root.querySelector('svg'), {
      rotate: 2.5,
      transformOrigin: '50% 100%',
      duration: 3.2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', toggleActions: 'play pause resume pause' },
    })
  })

  return (
    <div ref={scope} className={className} aria-hidden="true">
      <svg viewBox="0 0 120 220" className="h-full w-full overflow-visible">
        <path className="sprig-stem" d="M60 218 C 58 176, 70 144, 62 104 C 56 74, 66 44, 64 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        {leaves.map((l, i) => (
          <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`}>
            <g className="sprig-leaf">
              <path d={LEAF} fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              <path d={VEIN} fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </g>
          </g>
        ))}
        <path className="sprig-bud" d="M64 12 C 58 2, 62 -6, 64 -10 C 66 -6, 70 2, 64 12 Z" fill="var(--color-lime)" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </div>
  )
}
