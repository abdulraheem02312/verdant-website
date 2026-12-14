import { useEffect } from 'react'

let locks = 0

/** Locks page scrolling while `active` is true. Nested locks are counted. */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return
    const html = document.documentElement
    if (locks === 0) {
      const gap = window.innerWidth - html.clientWidth
      html.style.setProperty('--scrollbar-gap', `${gap}px`)
      html.style.overflow = 'hidden'
      document.body.style.paddingRight = gap ? `${gap}px` : ''
    }
    locks++
    return () => {
      locks--
      if (locks === 0) {
        html.style.overflow = ''
        document.body.style.paddingRight = ''
        html.style.removeProperty('--scrollbar-gap')
      }
    }
  }, [active])
}
