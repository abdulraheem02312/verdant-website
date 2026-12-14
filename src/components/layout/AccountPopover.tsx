import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Heart, ShoppingBag, Sprout, MessageCircle } from 'lucide-react'
import { useShop } from '../../context/ShopContext'

/**
 * Account panel. This is a demo storefront without sign-in, and the panel says so plainly,
 * while still giving quick access to the things that do work: bag, wishlist, finder, support.
 */
export function AccountPopover({ id, onClose }: { id: string; onClose: () => void }) {
  const { count, wishlist, openCart } = useShop()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      const btn = document.querySelector('[aria-controls="account-panel"]')
      if (!ref.current?.contains(e.target as Node) && !btn?.contains(e.target as Node)) onClose()
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const row = 'flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.92rem] font-semibold text-ink transition-colors hover:bg-mint'

  return (
    <motion.div
      ref={ref}
      id={id}
      className="absolute right-0 top-[calc(100%+10px)] w-[300px] rounded-3xl bg-canvas p-3 text-ink shadow-[0_24px_60px_-20px_rgb(25_43_36/0.4)] ring-1 ring-ink/8"
      initial={{ opacity: 0, y: -8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="rounded-2xl bg-forest p-4 text-canvas">
        <p className="font-serif text-xl">Your VERDANT</p>
        <p className="mt-1 text-[0.8rem] leading-snug text-canvas/75">
          This is a demo store, so sign-in is not part of it. Your bag and wishlist are saved in this browser.
        </p>
      </div>
      <ul className="mt-2">
        <li>
          <Link to="/wishlist" className={row} onClick={onClose}>
            <Heart size={18} className="text-forest" /> Wishlist <span className="ml-auto text-moss-ink">{wishlist.length}</span>
          </Link>
        </li>
        <li>
          <button
            type="button"
            className={`${row} w-full`}
            onClick={() => {
              onClose()
              openCart()
            }}
          >
            <ShoppingBag size={18} className="text-forest" /> Your bag <span className="ml-auto text-moss-ink">{count}</span>
          </button>
        </li>
        <li>
          <Link to="/plant-finder" className={row} onClick={onClose}>
            <Sprout size={18} className="text-forest" /> Plant finder
          </Link>
        </li>
        <li>
          <Link to="/contact" className={row} onClick={onClose}>
            <MessageCircle size={18} className="text-forest" /> Help and contact
          </Link>
        </li>
      </ul>
    </motion.div>
  )
}
