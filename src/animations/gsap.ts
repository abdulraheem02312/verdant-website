import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

gsap.defaults({ ease: 'expo.out', duration: 1.1 })
// Optional elements (e.g. an intro paragraph) are animated by selector; missing ones are fine.
gsap.config({ nullTargetWarn: false })
ScrollTrigger.config({ ignoreMobileResize: true })

/**
 * The VERDANT motion vocabulary. Every curve has one job, so the site moves with one voice:
 *   grow    things arriving: long, soft deceleration, like a leaf opening
 *   wipe    masks and curtains: symmetric, deliberate
 *   settle  small objects landing (pins, badges): a gentle overshoot
 *   drift   scroll-linked motion: linear, so it follows the hand exactly
 */
export const EASE = {
  grow: 'expo.out',
  wipe: 'power3.inOut',
  settle: 'back.out(1.7)',
  drift: 'none',
} as const

/** Media conditions used by every animated section. */
export const MOTION_QUERIES = {
  motion: '(prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
  desktop: '(min-width: 1024px)',
  mobile: '(max-width: 1023px)',
}

export type MotionConditions = Record<keyof typeof MOTION_QUERIES, boolean>

type DevFlags = { __VERDANT_STATIC?: boolean; __VERDANT_REDUCED?: boolean }
const dev = () => (import.meta.env.DEV ? (window as unknown as DevFlags) : {})

/** True when motion should be skipped: the user asked for reduced motion (or the dev `?reduced` / `?static` flags). */
export function motionDisabled(c?: Pick<MotionConditions, 'motion'>) {
  if (c && !c.motion) return true
  if (!c && window.matchMedia(MOTION_QUERIES.reduce).matches) return true
  const d = dev()
  return Boolean(d.__VERDANT_STATIC || d.__VERDANT_REDUCED)
}

/**
 * Page transitions. When a new page mounts behind the curtain, `revealAt` holds the moment the
 * curtain starts to lift, so content that is already on screen waits for it instead of
 * animating unseen underneath.
 */
export const pageMotion = { revealAt: 0 }

/** Extra delay (seconds) for an element that is on screen while the page curtain is still down. */
export function entryDelay(el: Element) {
  const wait = (pageMotion.revealAt - performance.now()) / 1000
  if (wait <= 0) return 0
  return el.getBoundingClientRect().top < window.innerHeight ? wait : 0
}

export { gsap, ScrollTrigger }
