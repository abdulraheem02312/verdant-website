import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { useShop } from '../../context/ShopContext'
import { useScrollLock } from '../../hooks/useScrollLock'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { bestsellers } from '../../data/products'
import { formatPrice } from '../../utils/format'
import { Button } from '../ui/Button'
import { Img } from '../ui/Img'
import { CartLine } from './CartLine'
import { FreeDeliveryMeter } from './FreeDeliveryMeter'
import { DemoCheckoutModal } from './DemoCheckoutModal'
import { LogoMark } from '../brand/Logo'

/** Slide-in bag with quantity controls, delivery progress and an honest demo checkout. */
export function CartDrawer() {
  const { cartOpen, closeCart, lines, count, subtotal, addToCart } = useShop()
  const [checkout, setCheckout] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  useScrollLock(cartOpen)

  // Focus moves in when the bag opens and back to the opener when it closes.
  // (Kept apart from the checkout state, so opening the demo checkout does not pull focus back here.)
  useEffect(() => {
    if (!cartOpen) return
    const prev = document.activeElement as HTMLElement | null
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>('button')?.focus(), 80)
    return () => {
      window.clearTimeout(t)
      prev?.focus?.()
    }
  }, [cartOpen])

  useEffect(() => {
    if (!cartOpen || checkout) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeCart()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [cartOpen, closeCart, checkout])

  // The checkout modal runs its own trap while it is open.
  useFocusTrap(panel, cartOpen && !checkout)

  const suggestions = bestsellers.filter((p) => !lines.some((l) => l.product.slug === p.slug)).slice(0, 2)

  return createPortal(
    <>
      <AnimatePresence>
        {cartOpen && (
          <div className="fixed inset-0 z-[60]">
            <motion.div className="absolute inset-0 bg-ink/45 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeCart} />
            <motion.aside
              ref={panel}
              role="dialog"
              aria-modal="true"
              aria-label="Your bag"
              className="absolute inset-y-0 right-0 flex w-full max-w-[480px] flex-col bg-canvas shadow-2xl sm:rounded-l-[28px]"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center justify-between px-6 pb-4 pt-6 sm:px-8">
                <h2 className="font-serif text-[1.9rem] leading-none">
                  Your bag <span className="align-top font-sans text-sm font-semibold text-moss-ink">({count})</span>
                </h2>
                <button type="button" onClick={closeCart} className="icon-btn bg-white text-forest hover:bg-mint" aria-label="Close bag">
                  <X />
                </button>
              </div>

              {lines.length === 0 ? (
                <div className="flex flex-1 flex-col overflow-y-auto px-6 pb-8 sm:px-8">
                  <div className="mt-6 grid place-items-center rounded-3xl bg-mint px-6 py-10 text-center">
                    <LogoMark className="h-12 w-12 text-forest animate-leaf-sway" />
                    <p className="mt-4 font-serif text-2xl">Your bag is waiting to grow.</p>
                    <p className="mt-2 max-w-xs text-sm text-moss-ink">Start with a bestseller, or let the plant finder suggest three that suit your space.</p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <Button to="/shop" size="sm" onClick={closeCart}>
                        Shop all
                      </Button>
                      <Button to="/plant-finder" size="sm" variant="secondary" onClick={closeCart}>
                        Plant finder
                      </Button>
                    </div>
                  </div>
                  <p className="eyebrow mt-10 text-moss-ink">Loved right now</p>
                  <ul className="mt-4 space-y-3">
                    {bestsellers.slice(0, 3).map((p) => (
                      <li key={p.slug} className="flex items-center gap-4 rounded-2xl bg-white p-3">
                        <div className="frame aspect-square w-16 shrink-0 !rounded-xl">
                          <Img src={p.image} alt="" sizes="64px" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <Link to={`/product/${p.slug}`} onClick={closeCart} className="link-underline font-serif text-lg leading-tight">
                            {p.name}
                          </Link>
                          <p className="text-sm text-moss-ink">{formatPrice(p.price)}</p>
                        </div>
                        <button type="button" className="btn btn--accent btn--sm btn--no-icon" onClick={() => addToCart(p.slug)} aria-label={`Add ${p.name} to bag`}>
                          <span>Add</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <>
                  <div className="px-6 sm:px-8">
                    <FreeDeliveryMeter subtotal={subtotal} />
                  </div>
                  <ul className="mt-2 flex-1 divide-y divide-ink/8 overflow-y-auto overscroll-contain px-6 sm:px-8">
                    <AnimatePresence initial={false}>
                      {lines.map((l) => (
                        <CartLine key={l.product.slug} {...l} onNavigate={closeCart} />
                      ))}
                    </AnimatePresence>
                    {suggestions.length > 0 && (
                      <li className="py-5">
                        <p className="eyebrow text-moss-ink">Pairs well with</p>
                        <div className="mt-3 grid grid-cols-2 gap-3">
                          {suggestions.map((p) => (
                            <button
                              key={p.slug}
                              type="button"
                              onClick={() => addToCart(p.slug)}
                              className="group flex items-center gap-3 rounded-2xl bg-white p-2.5 text-left transition-colors hover:bg-mint"
                              aria-label={`Add ${p.name} to bag`}
                            >
                              <span className="frame aspect-square w-12 shrink-0 !rounded-lg">
                                <Img src={p.image} alt="" sizes="48px" />
                              </span>
                              <span className="min-w-0">
                                <span className="block truncate text-[0.82rem] font-semibold">{p.name}</span>
                                <span className="text-[0.78rem] text-moss-ink">+ {formatPrice(p.price)}</span>
                              </span>
                            </button>
                          ))}
                        </div>
                      </li>
                    )}
                  </ul>
                  <div className="border-t border-ink/8 bg-white/60 px-6 pb-6 pt-5 sm:px-8">
                    <div className="flex items-baseline justify-between">
                      <span className="text-moss-ink">Subtotal</span>
                      <span className="font-serif text-[1.8rem] leading-none tabular-nums">{formatPrice(subtotal)}</span>
                    </div>
                    <p className="mt-1 text-[0.78rem] text-moss-ink">Delivery and taxes are shown at checkout. Demo store: no payment is taken.</p>
                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <Button to="/cart" variant="secondary" icon={false} onClick={closeCart} block>
                        View bag
                      </Button>
                      <Button onClick={() => setCheckout(true)} block>
                        Checkout
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
      <DemoCheckoutModal open={checkout} onClose={() => setCheckout(false)} />
    </>,
    document.body,
  )
}
