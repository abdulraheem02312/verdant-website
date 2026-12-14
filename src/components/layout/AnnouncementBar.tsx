import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { announcements } from '../../data/content'

/** Slim forest bar with a softly pulsing indicator and gently rotating messages. Pauses on hover. */
export function AnnouncementBar() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = window.setInterval(() => setI((n) => (n + 1) % announcements.length), 4800)
    return () => window.clearInterval(t)
  }, [paused])

  return (
    <div
      className="on-dark relative flex h-[var(--announce-h)] items-center justify-center overflow-hidden bg-forest px-4 text-canvas"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Store announcements"
      role="region"
    >
      <span className="relative mr-3 flex h-2 w-2 shrink-0" aria-hidden="true">
        <span className="animate-pulse-ring absolute inset-0 rounded-full bg-lime" />
        <span className="relative h-2 w-2 rounded-full bg-lime" />
      </span>
      <div className="relative h-5 min-w-0 flex-1 sm:flex-none sm:w-[26rem]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={i}
            className="absolute inset-0 truncate text-center text-[0.74rem] font-semibold tracking-[0.02em] sm:text-[0.78rem] sm:tracking-[0.08em]"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            {announcements[i]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  )
}
