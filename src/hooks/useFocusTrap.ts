import { useEffect, type RefObject } from 'react'

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Keeps Tab and Shift+Tab inside `ref` while `active` is true, so keyboard focus
 * cannot slip behind an open dialog. With `restore`, focus goes back to the
 * element that was focused when the trap started (usually the opener).
 * `include` is a selector for controls outside the panel that still belong to it,
 * such as a close button that stays in the header.
 */
export function useFocusTrap(ref: RefObject<HTMLElement | null>, active = true, restore = false, include?: string) {
  useEffect(() => {
    if (!active) return
    const opener = document.activeElement as HTMLElement | null
    const panel = ref.current
    const onKey = (e: KeyboardEvent) => {
      const root = ref.current
      if (e.key !== 'Tab' || !root) return
      const extra = include ? [...document.querySelectorAll<HTMLElement>(include)] : []
      const items = [...extra, ...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.getClientRects().length > 0)
      if (!items.length) return
      const at = items.indexOf(document.activeElement as HTMLElement)
      // Outside the list: wrap to the first (or last) control. Inside: step through the list in order.
      const next = at === -1 ? (e.shiftKey ? items.length - 1 : 0) : (at + (e.shiftKey ? -1 : 1) + items.length) % items.length
      e.preventDefault()
      items[next].focus()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      // Only hand focus back if it is still in the closing panel (or lost), never steal it from a new dialog.
      const now = document.activeElement
      const lost = !now || now === document.body || panel?.contains(now)
      if (restore && lost && opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [ref, active, restore, include])
}

/** Callback ref that focuses an element once when it mounts (for success messages and new steps). */
export function focusOnMount(el: HTMLElement | null) {
  el?.focus({ preventScroll: true })
}
