import { type ElementType, type ReactNode, createElement } from 'react'
import { useGsap } from '../../animations/useGsap'
import { gsap, EASE, entryDelay } from '../../animations/gsap'

type Props = {
  as?: ElementType
  className?: string
  children: ReactNode
  id?: string
  'aria-labelledby'?: string
}

/** Where a clip reveal opens from. */
const CLIP_FROM: Record<string, string> = {
  up: 'inset(100% 0% 0% 0%)',
  down: 'inset(0% 0% 100% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
  center: 'inset(0% 50% 0% 50%)',
}
const TILE_ORDER = ['up', 'left', 'down', 'right']

/**
 * A section that reveals its marked children as they scroll into view. Each kind has one job:
 *
 *   data-reveal="words"    headlines: masked words rise and unfurl from a slight tilt (use <SplitText>)
 *   data-reveal="clip"     images: a mask wipes open while the photo settles from a zoom
 *                          data-clip="up | down | left | right | center" picks the direction
 *   data-reveal="tiles"    galleries: every child image wipes open from a different side, in reading order
 *   data-reveal="stagger"  lists: children arrive one after another (data-from="right" slides them in like a shelf)
 *   data-reveal="line"     rules: draw from left to right
 *   data-reveal / "fade"   supporting copy only: a short, quiet rise
 *
 *   data-parallax="0.1"    the image inside drifts against the scroll for depth (half strength on touch screens)
 *   data-delay="0.2"       optional delay in seconds
 */
export function AnimatedSection({ as = 'section', className, children, ...rest }: Props) {
  const scope = useGsap<HTMLElement>((c, root) => {
    const dist = c.desktop ? 1 : 0.6
    const parallaxed = new Set<HTMLImageElement>()

    // Depth first, so clip reveals know which images keep a parallax scale.
    root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
      const img = el.querySelector('img')
      if (!img) return
      const amount = Number(el.dataset.parallax || 0.1) * (c.desktop ? 1 : 0.5)
      parallaxed.add(img)
      gsap.set(img, { scale: 1 + amount * 1.15 })
      gsap.fromTo(img, { yPercent: -amount * 50 }, { yPercent: amount * 50, ease: EASE.drift, scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
    })

    const clipIn = (el: HTMLElement, from: string, delay: number) => {
      const img = el.querySelector('img')
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true }, delay })
      tl.fromTo(el, { clipPath: CLIP_FROM[from] ?? CLIP_FROM.up }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.35, ease: EASE.wipe, clearProps: 'clipPath' })
      if (!img) return
      if (parallaxed.has(img)) {
        const base = Number(gsap.getProperty(img, 'scale'))
        tl.fromTo(img, { scale: base + 0.18 }, { scale: base, duration: 1.8, ease: EASE.grow }, 0.12)
      } else {
        tl.from(img, { scale: 1.22, duration: 1.8, ease: EASE.grow, clearProps: 'transform' }, 0.12)
      }
    }

    root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      const kind = el.dataset.reveal || 'fade'
      const delay = Number(el.dataset.delay || 0) + entryDelay(el)
      const trigger = { trigger: el, start: 'top 88%', once: true }

      if (kind === 'words') {
        gsap.from(el.querySelectorAll('.split-word'), { yPercent: 115, rotate: 5, transformOrigin: '0% 100%', duration: 1.2, stagger: 0.055, ease: EASE.grow, delay, scrollTrigger: trigger })
      } else if (kind === 'clip') {
        clipIn(el, el.dataset.clip || 'up', delay)
      } else if (kind === 'tiles') {
        Array.from(el.children).forEach((child, i) => {
          clipIn(child as HTMLElement, TILE_ORDER[i % TILE_ORDER.length], delay + (i % 3) * 0.08)
        })
      } else if (kind === 'stagger') {
        const fromRight = el.dataset.from === 'right'
        gsap.from(el.children, {
          ...(fromRight ? { x: 90 * dist } : { y: 36 * dist }),
          opacity: 0,
          duration: fromRight ? 1.3 : 1,
          stagger: fromRight ? 0.11 : 0.09,
          ease: EASE.grow,
          delay,
          scrollTrigger: trigger,
          clearProps: 'transform,opacity',
        })
      } else if (kind === 'line') {
        gsap.from(el, { scaleX: 0, transformOrigin: '0% 50%', duration: 1.4, ease: EASE.wipe, delay, scrollTrigger: trigger })
      } else {
        gsap.from(el, { y: 22 * dist, opacity: 0, duration: 1, ease: EASE.grow, delay, scrollTrigger: trigger, clearProps: 'transform,opacity' })
      }
    })
  })
  return createElement(as, { ref: scope, className, ...rest }, children)
}
