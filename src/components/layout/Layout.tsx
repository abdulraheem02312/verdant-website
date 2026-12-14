import { Suspense, useEffect, useRef, useState } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { Toasts } from './Toasts'
import { CartDrawer } from '../cart/CartDrawer'
import { ScrollTrigger, pageMotion } from '../../animations/gsap'
import { LogoMark } from '../brand/Logo'

/** Keeps the outgoing page rendered while it fades out. */
function FrozenOutlet() {
  const outlet = useOutlet()
  const [frozen] = useState(outlet)
  return frozen
}

const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const
/** Seconds after a new page mounts before the curtain starts to lift (content on screen waits for it). */
const REVEAL_DELAY = 0.08

/**
 * Page transition: a forest curtain rises from the bottom over the old page with the leaf mark,
 * the scroll resets out of sight, then the curtain keeps rising off the top to uncover the new page.
 * One continuous upward movement, the direction of growth.
 */
function Curtain() {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] grid place-items-center bg-forest"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      animate={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.75, ease: CURTAIN_EASE, delay: REVEAL_DELAY } }}
      exit={{ clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'], transition: { duration: 0.5, ease: CURTAIN_EASE } }}
    >
      <motion.span
        className="block"
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 0, y: -40, transition: { duration: 0.45, ease: CURTAIN_EASE, delay: REVEAL_DELAY } }}
        exit={{ opacity: [0, 1], y: [40, 0], rotate: [-12, 0], transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.12 } }}
      >
        <LogoMark className="h-12 w-12 text-lime" />
      </motion.span>
    </motion.div>
  )
}

// A full screen tall, so the footer stays below the fold while a page loads and does not jump (layout shift) when it arrives.
function PageFallback() {
  return (
    <div className="grid min-h-[100svh] place-items-center" role="status" aria-label="Loading">
      <LogoMark className="h-10 w-10 text-forest/40 animate-leaf-sway" />
    </div>
  )
}

export function Layout() {
  const location = useLocation()
  // OS setting, or the development '?reduced' preview flag.
  const reduce = useReducedMotion() || (import.meta.env.DEV && Boolean((window as unknown as { __VERDANT_REDUCED?: boolean }).__VERDANT_REDUCED))

  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  // Once the new page is uncovered: recalculate scroll positions and follow an anchor (e.g. /contact#faq).
  useEffect(() => {
    const t = window.setTimeout(() => {
      ScrollTrigger.refresh()
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, reduce ? 250 : 900)
    return () => window.clearTimeout(t)
  }, [location.pathname, location.hash, reduce])

  // After a page change (not the first load), move keyboard and screen reader focus to the new page,
  // instead of leaving it on the document body. Skipped while a dialog is open.
  const lastPath = useRef(location.pathname)
  useEffect(() => {
    if (lastPath.current === location.pathname) return
    lastPath.current = location.pathname
    const t = window.setTimeout(() => {
      if (document.querySelector('[aria-modal="true"]')) return
      document.getElementById('main')?.focus({ preventScroll: true })
    }, reduce ? 300 : 950)
    return () => window.clearTimeout(t)
  }, [location.pathname, reduce])

  const onExitComplete = () => {
    window.scrollTo(0, 0)
    // The next page mounts now; its on-screen entrances start as the curtain lifts.
    pageMotion.revealAt = performance.now() + (reduce ? 0 : (REVEAL_DELAY + 0.3) * 1000)
  }

  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait" initial={false} onExitComplete={onExitComplete}>
        <motion.main
          id="main"
          key={location.pathname}
          tabIndex={-1}
          className="outline-none"
          initial={reduce ? { opacity: 0 } : false}
          animate={{ opacity: 1, transition: { duration: 0.25 } }}
          exit={reduce ? { opacity: 0, transition: { duration: 0.2 } } : undefined}
        >
          {!reduce && <Curtain />}
          <Suspense fallback={<PageFallback />}>
            <FrozenOutlet />
          </Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <CartDrawer />
      <Toasts />
    </>
  )
}
