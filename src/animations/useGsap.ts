import { useLayoutEffect, useRef, type DependencyList } from 'react'
import { gsap, MOTION_QUERIES, motionDisabled, type MotionConditions } from './gsap'

/**
 * Runs GSAP code scoped to a container. Animations only run when the user has not asked
 * for reduced motion; everything is reverted (and ScrollTriggers killed) on unmount.
 *
 * The callback receives the media conditions so it can use lighter motion on small screens.
 */
export function useGsap<T extends HTMLElement = HTMLElement>(
  setup: (c: MotionConditions, root: T) => void | (() => void),
  deps: DependencyList = [],
) {
  const scope = useRef<T>(null)

  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return
    const mm = gsap.matchMedia(root)
    mm.add(MOTION_QUERIES, (ctx) => {
      const c = ctx.conditions as MotionConditions
      if (motionDisabled(c)) return
      return setup(c, root)
    })
    return () => mm.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return scope
}
