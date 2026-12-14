import { AnimatePresence, motion } from 'motion/react'
import { Check, Heart, X } from 'lucide-react'
import { useShop } from '../../context/ShopContext'
import { Img } from '../ui/Img'

/** Small confirmation toasts (added to bag, saved to wishlist). */
export function Toasts() {
  const { toasts, dismissToast, openCart } = useShop()
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[65] flex flex-col items-center gap-2 px-4 sm:bottom-6 sm:left-auto sm:right-6 sm:items-end" aria-live="polite" aria-atomic="false">
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97, transition: { duration: 0.25 } }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="on-dark pointer-events-auto flex w-full max-w-[380px] items-center gap-3 rounded-2xl bg-forest p-2.5 pr-3 text-canvas shadow-[0_20px_50px_-15px_rgb(25_43_36/0.55)]"
            role="status"
          >
            {t.product ? (
              <div className="frame aspect-square w-12 shrink-0 !rounded-xl">
                <Img src={t.product.image} alt="" sizes="48px" />
              </div>
            ) : null}
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 text-[0.82rem] font-semibold text-lime">
                {t.kind === 'wish' ? <Heart size={13} fill="currentColor" /> : <Check size={14} strokeWidth={3} />}
                {t.title}
              </p>
              {t.body && <p className="truncate text-[0.88rem] text-canvas/85">{t.body}</p>}
            </div>
            {t.kind === 'cart' && (
              <button
                type="button"
                className="shrink-0 rounded-full bg-lime px-3.5 py-2 text-[0.78rem] font-bold text-forest transition-transform active:scale-95"
                onClick={() => {
                  dismissToast(t.id)
                  openCart()
                }}
              >
                View bag
              </button>
            )}
            <button type="button" className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-canvas/70 hover:text-canvas" onClick={() => dismissToast(t.id)} aria-label="Dismiss">
              <X size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
