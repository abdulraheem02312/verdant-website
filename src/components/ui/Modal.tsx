import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { useScrollLock } from '../../hooks/useScrollLock'

type ModalProps = {
  open: boolean
  onClose: () => void
  title: string
  /** Visually hide the title (still read by screen readers). */
  hideTitle?: boolean
  children: ReactNode
  className?: string
  variant?: 'dialog' | 'lightbox'
}

/** Accessible modal: focus moves in, Escape closes, focus returns on close, page scroll is locked. */
export function Modal({ open, onClose, title, hideTitle, children, className = '', variant = 'dialog' }: ModalProps) {
  const panel = useRef<HTMLDivElement>(null)
  const returnTo = useRef<HTMLElement | null>(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  useScrollLock(open)

  useEffect(() => {
    if (!open) return
    returnTo.current = document.activeElement as HTMLElement
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>('[data-autofocus], button, a, input')?.focus(), 60)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current()
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(t)
      document.removeEventListener('keydown', onKey)
      returnTo.current?.focus?.()
    }
  }, [open])

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] grid place-items-center p-4 sm:p-6">
          <motion.div
            className={`absolute inset-0 ${variant === 'lightbox' ? 'bg-ink/85' : 'bg-ink/45'} backdrop-blur-[3px]`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
          />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={`relative w-full ${variant === 'lightbox' ? 'max-w-5xl' : 'max-w-lg rounded-[28px] bg-canvas p-7 shadow-2xl sm:p-10'} ${className}`}
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              type="button"
              onClick={onClose}
              className={`icon-btn absolute right-3 top-3 z-10 ${variant === 'lightbox' ? 'bg-canvas text-forest' : 'bg-white text-forest hover:bg-mint'}`}
              aria-label="Close"
            >
              <X />
            </button>
            {!hideTitle && <h2 className="text-h3 pr-10 text-forest">{title}</h2>}
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
