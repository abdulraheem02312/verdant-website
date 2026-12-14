import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Heart, Search, ShoppingBag, UserRound } from 'lucide-react'
import { Logo } from '../brand/Logo'
import { mainNav } from '../../data/navigation'
import { useShop } from '../../context/ShopContext'
import { useScrollLock } from '../../hooks/useScrollLock'
import { AnnouncementBar } from './AnnouncementBar'
import { MegaMenu } from './MegaMenu'
import { MobileMenu } from './MobileMenu'
import { SearchOverlay } from './SearchOverlay'
import { AccountPopover } from './AccountPopover'

/**
 * Header: announcement bar + navigation. Transparent over the home hero, then a refined
 * solid bar once you scroll. Hides while scrolling down and returns when scrolling up.
 */
export function Navbar() {
  const { pathname } = useLocation()
  const { count, wishlist, openCart } = useShop()
  const overHero = pathname === '/'

  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [mega, setMega] = useState(false)
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  const [account, setAccount] = useState(false)
  // Sliding pill: follows the hovered link, rests on the section you are in.
  const [hoverNav, setHoverNav] = useState<string | null>(null)
  const activeNav = mainNav.find((i) => pathname === i.to || pathname.startsWith(i.to + '/') || (i.to === '/shop' && pathname.startsWith('/product')))?.to ?? null
  const pillAt = hoverNav ?? activeNav
  const lastY = useRef(0)
  const closeTimer = useRef<number | undefined>(undefined)

  useScrollLock(menu || search)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      const goingDown = y > lastY.current + 4
      const goingUp = y < lastY.current - 4
      if (goingDown && y > 560) setHidden(true)
      else if (goingUp || y < 560) setHidden(false)
      lastY.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close every menu on navigation.
  useEffect(() => {
    setMega(false)
    setMenu(false)
    setSearch(false)
    setAccount(false)
  }, [pathname])

  const openMega = () => {
    window.clearTimeout(closeTimer.current)
    setMega(true)
  }
  const closeMegaSoon = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setMega(false), 160)
  }
  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  useEffect(() => {
    if (!mega) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMega(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [mega])

  const closeMenu = useCallback(() => setMenu(false), [])
  const closeSearch = useCallback(() => setSearch(false), [])
  const openSearch = useCallback(() => {
    setMenu(false)
    setSearch(true)
  }, [])

  const solid = scrolled || mega || !overHero
  const light = overHero && !scrolled && !mega && !menu
  const onDarkMenu = menu
  const tone = onDarkMenu ? 'text-canvas' : light ? 'text-canvas' : 'text-ink'
  const shift = hidden && !mega && !menu && !account ? '-100%' : scrolled ? 'calc(var(--announce-h) * -1)' : '0px'

  return (
    <>
      <a href="#main" className="sr-only z-[100] rounded-full bg-lime px-5 py-3 font-semibold text-forest focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ transform: `translateY(${shift})` }}
        onMouseLeave={closeMegaSoon}
      >
        {/* First load: the bar descends once the page has introduced itself (after the hero on the homepage). */}
        <motion.div initial={{ y: '-100%' }} animate={{ y: 0 }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: overHero ? 0.95 : 0.1 }}>
        <AnnouncementBar />
        <div
          className={`relative transition-[background-color,box-shadow,color] duration-500 ${tone} ${
            onDarkMenu ? 'bg-transparent' : solid ? 'bg-canvas/92 shadow-[0_1px_0_rgb(25_43_36/0.08)] backdrop-blur-xl' : 'bg-transparent'
          } ${light || onDarkMenu ? 'on-dark' : ''}`}
        >
          {light && <div className="pointer-events-none absolute inset-x-0 top-0 h-[180%] bg-gradient-to-b from-ink/45 to-transparent" aria-hidden="true" />}
          <div className="container-x relative grid h-[var(--header-h)] grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]">
            <Link to="/" className="justify-self-start rounded-md" aria-label="VERDANT home">
              <Logo />
            </Link>

            <nav className="hidden lg:block" aria-label="Main">
              <ul className="flex items-center gap-1 xl:gap-2" onMouseLeave={() => setHoverNav(null)}>
                {mainNav.map((item) =>
                  item.mega ? (
                    <li key={item.to} className="relative isolate flex items-center pr-1" onMouseEnter={() => { openMega(); setHoverNav(item.to) }}>
                      {pillAt === item.to && (
                        <motion.span layoutId="nav-pill" className={`absolute inset-0 -z-10 rounded-full ${light ? 'bg-canvas/15' : 'bg-forest/[0.07]'}`} transition={{ type: 'spring', stiffness: 420, damping: 36 }} aria-hidden="true" />
                      )}
                      <NavLink to={item.to} className="block rounded-full px-3 py-2 text-[0.92rem] font-semibold">
                        {item.label}
                      </NavLink>
                      <button
                        type="button"
                        className="grid h-8 w-7 place-items-center rounded-full"
                        aria-expanded={mega}
                        aria-controls="mega-menu"
                        aria-label="Show shop categories"
                        onClick={() => setMega((m) => !m)}
                      >
                        <ChevronDown size={15} className={`transition-transform duration-500 ${mega ? 'rotate-180' : ''}`} />
                      </button>
                    </li>
                  ) : (
                    <li key={item.to} className="relative isolate" onMouseEnter={() => { closeMegaSoon(); setHoverNav(item.to) }}>
                      {pillAt === item.to && (
                        <motion.span layoutId="nav-pill" className={`absolute inset-0 -z-10 rounded-full ${light ? 'bg-canvas/15' : 'bg-forest/[0.07]'}`} transition={{ type: 'spring', stiffness: 420, damping: 36 }} aria-hidden="true" />
                      )}
                      <NavLink to={item.to} className="block rounded-full px-3 py-2 text-[0.92rem] font-semibold">
                        {item.label}
                      </NavLink>
                    </li>
                  ),
                )}
              </ul>
            </nav>

            <div className="flex items-center justify-self-end gap-0.5 sm:gap-1">
              <button type="button" className="icon-btn icon-btn--soft" onClick={openSearch} aria-label="Search">
                <Search />
              </button>
              <div className="relative hidden sm:block">
                <button
                  type="button"
                  className="icon-btn icon-btn--soft"
                  onClick={() => setAccount((a) => !a)}
                  aria-expanded={account}
                  aria-controls="account-panel"
                  aria-label="Account"
                >
                  <UserRound />
                </button>
                <AnimatePresence>{account && <AccountPopover id="account-panel" onClose={() => setAccount(false)} />}</AnimatePresence>
              </div>
              <Link to="/wishlist" className="icon-btn icon-btn--soft hidden md:inline-grid" aria-label={`Wishlist, ${wishlist.length} saved`}>
                <Heart />
                {wishlist.length > 0 && <Badge n={wishlist.length} />}
              </Link>
              <button type="button" className="icon-btn icon-btn--soft" onClick={openCart} aria-label={`Open bag, ${count} item${count === 1 ? '' : 's'}`}>
                <ShoppingBag />
                <AnimatePresence>{count > 0 && <Badge n={count} key="bag" />}</AnimatePresence>
              </button>
              <button
                type="button"
                className="relative ml-1 grid h-11 w-11 place-items-center rounded-full lg:hidden"
                onClick={() => setMenu((m) => !m)}
                aria-expanded={menu}
                aria-controls="mobile-menu"
                aria-label={menu ? 'Close menu' : 'Open menu'}
              >
                <span className="relative block h-3.5 w-6" aria-hidden="true">
                  <span
                    className={`absolute left-0 h-[1.8px] w-full rounded-full bg-current transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                      menu ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'
                    }`}
                  />
                  <span
                    className={`absolute right-0 h-[1.8px] rounded-full bg-current transition-all duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                      menu ? 'top-1/2 w-full -translate-y-1/2 -rotate-45' : 'bottom-0 w-4'
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
          <AnimatePresence>{mega && <MegaMenu id="mega-menu" onNavigate={() => setMega(false)} />}</AnimatePresence>
        </div>
        </motion.div>
      </header>

      <AnimatePresence>{menu && <MobileMenu id="mobile-menu" onClose={closeMenu} onSearch={openSearch} />}</AnimatePresence>
      <AnimatePresence>{search && <SearchOverlay onClose={closeSearch} />}</AnimatePresence>
    </>
  )
}

function Badge({ n }: { n: number }) {
  return (
    <motion.span
      key={n}
      initial={{ scale: 0.4, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.4, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 520, damping: 22 }}
      className="absolute right-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-lime px-1 text-[0.66rem] font-bold leading-none text-forest"
      aria-hidden="true"
    >
      {n}
    </motion.span>
  )
}
