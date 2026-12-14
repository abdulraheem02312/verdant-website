import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, useIsPresent } from 'motion/react'
import { Heart, Search, ShoppingBag, ArrowUpRight } from 'lucide-react'
import { useShop } from '../../context/ShopContext'
import { socialLinks } from '../brand/SocialIcons'
import { LogoMark } from '../brand/Logo'
import { useFocusTrap } from '../../hooks/useFocusTrap'

const primary = [
  { label: 'Shop all', to: '/shop' },
  { label: 'Indoor Plants', to: '/shop/indoor-plants' },
  { label: 'Planters', to: '/shop/planters' },
  { label: 'Plant Care', to: '/shop/plant-care' },
  { label: 'Botanical Gifts', to: '/shop/collections' },
]
const secondary = [
  { label: 'Plant Finder', to: '/plant-finder' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Journal', to: '/journal' },
  { label: 'Contact', to: '/contact' },
]

type Props = { id: string; onClose: () => void; onSearch: () => void }

/** Full-screen mobile navigation on forest green with large serif links. */
export function MobileMenu({ id, onClose, onSearch }: Props) {
  const { count, wishlist, openCart } = useShop()
  const panel = useRef<HTMLDivElement>(null)
  // While the closing animation plays the menu is no longer "present": release focus at once.
  const present = useIsPresent()
  // The header's close button stays visible above the menu, so it is part of the Tab cycle.
  useFocusTrap(panel, present, true, `[aria-controls="${id}"]`)

  useEffect(() => {
    const first = panel.current?.querySelector<HTMLElement>('a, button')
    first?.focus()
  }, [])

  useEffect(() => {
    if (!present) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, present])

  return (
    <motion.div
      id={id}
      ref={panel}
      className="on-dark fixed inset-0 z-40 overflow-hidden bg-forest text-canvas lg:hidden"
      initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
      animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
      exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
      transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1] }}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
    >
      <div className="pointer-events-none absolute -right-24 bottom-24 h-[26rem] w-[26rem] text-canvas/[0.04]" aria-hidden="true">
        <LogoMark className="h-full w-full animate-leaf-sway" />
      </div>
      {/* The links scroll in their own area below the header, so on short screens they never slide under the logo. */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col overflow-y-auto overscroll-contain" style={{ top: 'calc(var(--header-h) + var(--announce-h))' }}>
        <div className="container-x relative flex flex-1 flex-col pb-10 pt-5">
          <motion.nav
            aria-label="Mobile"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.25 } } }}
          >
            <motion.p variants={item} className="eyebrow mb-4 text-lime">
              Shop
            </motion.p>
            <ul>
              {primary.map((l) => (
                <motion.li key={l.to} variants={item} className="border-b border-canvas/10">
                  <NavLink
                    to={l.to}
                    end
                    onClick={onClose}
                    className="group flex items-center justify-between py-3 font-serif text-[clamp(1.9rem,8vw,2.6rem)] leading-tight aria-[current=page]:text-lime"
                  >
                    {l.label}
                    <ArrowUpRight className="h-6 w-6 text-canvas/40 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </NavLink>
                </motion.li>
              ))}
            </ul>
            <motion.ul variants={item} className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3">
              {secondary.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} onClick={onClose} className="text-[1.08rem] font-semibold text-canvas/85 aria-[current=page]:text-lime">
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </motion.ul>
          </motion.nav>

          <motion.div
            className="mt-10 grid grid-cols-3 gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <button type="button" onClick={onSearch} className="flex min-h-[72px] flex-col items-center justify-center gap-1.5 rounded-2xl bg-canvas/8 text-sm font-semibold">
              <Search size={20} /> Search
            </button>
            <Link to="/wishlist" onClick={onClose} className="flex min-h-[72px] flex-col items-center justify-center gap-1.5 rounded-2xl bg-canvas/8 text-sm font-semibold">
              <Heart size={20} /> Wishlist ({wishlist.length})
            </Link>
            <button
              type="button"
              onClick={() => {
                onClose()
                openCart()
              }}
              className="flex min-h-[72px] flex-col items-center justify-center gap-1.5 rounded-2xl bg-lime text-sm font-semibold text-forest"
            >
              <ShoppingBag size={20} /> Bag ({count})
            </button>
          </motion.div>

          <div className="mt-auto flex items-center justify-between pt-10">
            <p className="font-serif text-lg italic text-canvas/70">Bring your space to life.</p>
            <div className="flex gap-1">
              {socialLinks.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="icon-btn text-canvas/80 hover:text-lime" aria-label={`${label} (opens in a new tab)`}>
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const } },
}
