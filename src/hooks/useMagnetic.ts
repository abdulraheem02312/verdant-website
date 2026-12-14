import { useEffect, useRef } from 'react'
import { gsap, motionDisabled } from '../animations/gsap'

/**
 * Magnetic pull towards the cursor for primary calls to action. The round icon inside a button
 * travels further than the button itself, which gives the pull a layered, physical feel.
 * Only on fine pointers, and never when reduced motion is requested.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.28) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || motionDisabled()) return
    const inner = el.querySelector<HTMLElement>('.btn__icon, [data-magnetic-inner]')
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' })
    const ixTo = inner ? gsap.quickTo(inner, 'x', { duration: 0.5, ease: 'power3.out' }) : null
    const iyTo = inner ? gsap.quickTo(inner, 'y', { duration: 0.5, ease: 'power3.out' }) : null
    // The icon sits close to the pill edge (which clips), so its extra travel is capped.
    const cap = gsap.utils.clamp(-6, 6)
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height / 2)
      xTo(dx * strength)
      yTo(dy * strength)
      ixTo?.(cap(dx * strength * 0.55))
      iyTo?.(cap(dy * strength * 0.55))
    }
    const leave = () => {
      xTo(0)
      yTo(0)
      ixTo?.(0)
      iyTo?.(0)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      gsap.killTweensOf(inner ? [el, inner] : el)
      gsap.set(inner ? [el, inner] : el, { x: 0, y: 0 })
    }
  }, [strength])
  return ref
}
