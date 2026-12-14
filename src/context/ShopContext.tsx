import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from 'react'
import { productBySlug } from '../data/products'
import type { Product } from '../data/types'

export const FREE_DELIVERY_THRESHOLD = 100

type CartLine = { slug: string; qty: number }

type State = { cart: CartLine[]; wishlist: string[] }

type Action =
  | { type: 'add'; slug: string; qty: number }
  | { type: 'setQty'; slug: string; qty: number }
  | { type: 'remove'; slug: string }
  | { type: 'clear' }
  | { type: 'toggleWish'; slug: string }
  | { type: 'hydrate'; state: State }

const STORAGE_KEY = 'verdant.store.v1'
const MAX_QTY = 20

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'add': {
      const existing = state.cart.find((l) => l.slug === action.slug)
      const cart = existing
        ? state.cart.map((l) => (l.slug === action.slug ? { ...l, qty: Math.min(MAX_QTY, l.qty + action.qty) } : l))
        : [...state.cart, { slug: action.slug, qty: Math.min(MAX_QTY, action.qty) }]
      return { ...state, cart }
    }
    case 'setQty':
      if (action.qty <= 0) return { ...state, cart: state.cart.filter((l) => l.slug !== action.slug) }
      return { ...state, cart: state.cart.map((l) => (l.slug === action.slug ? { ...l, qty: Math.min(MAX_QTY, action.qty) } : l)) }
    case 'remove':
      return { ...state, cart: state.cart.filter((l) => l.slug !== action.slug) }
    case 'clear':
      return { ...state, cart: [] }
    case 'toggleWish':
      return {
        ...state,
        wishlist: state.wishlist.includes(action.slug)
          ? state.wishlist.filter((s) => s !== action.slug)
          : [...state.wishlist, action.slug],
      }
    case 'hydrate':
      return action.state
  }
}

function load(): State {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { cart: [], wishlist: [] }
    const parsed = JSON.parse(raw) as Partial<State>
    const cart = Array.isArray(parsed.cart)
      ? parsed.cart.filter((l) => l && productBySlug(l.slug) && Number.isFinite(l.qty) && l.qty > 0)
      : []
    const wishlist = Array.isArray(parsed.wishlist) ? parsed.wishlist.filter((s) => productBySlug(s)) : []
    return { cart, wishlist }
  } catch {
    return { cart: [], wishlist: [] }
  }
}

export type Toast = { id: number; title: string; body?: string; product?: Product; kind: 'cart' | 'wish' | 'info' }

interface ShopContextValue {
  lines: { product: Product; qty: number; lineTotal: number }[]
  count: number
  subtotal: number
  wishlist: string[]
  isWished: (slug: string) => boolean
  addToCart: (slug: string, qty?: number, opts?: { openDrawer?: boolean }) => void
  setQty: (slug: string, qty: number) => void
  removeFromCart: (slug: string) => void
  clearCart: () => void
  toggleWish: (slug: string) => void
  cartOpen: boolean
  openCart: () => void
  closeCart: () => void
  toasts: Toast[]
  pushToast: (t: Omit<Toast, 'id'>) => void
  dismissToast: (id: number) => void
}

const ShopContext = createContext<ShopContextValue | null>(null)

export function ShopProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, load)
  const [cartOpen, setCartOpen] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])
  const toastId = useRef(0)
  const timers = useRef(new Map<number, number>())

  // Persist to localStorage and keep several tabs in sync. A state that just
  // arrived from another tab is not written back, so tabs never echo stale data.
  const fromOtherTab = useRef(false)
  useEffect(() => {
    if (fromOtherTab.current) {
      fromOtherTab.current = false
      return
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY) return
      fromOtherTab.current = true
      dispatch({ type: 'hydrate', state: load() })
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  useEffect(() => {
    const map = timers.current
    return () => map.forEach((t) => window.clearTimeout(t))
  }, [])

  const dismissToast = useCallback((id: number) => {
    setToasts((ts) => ts.filter((t) => t.id !== id))
    const t = timers.current.get(id)
    if (t) window.clearTimeout(t)
    timers.current.delete(id)
  }, [])

  const pushToast = useCallback(
    (t: Omit<Toast, 'id'>) => {
      const id = ++toastId.current
      setToasts((ts) => [...ts.slice(-2), { ...t, id }])
      timers.current.set(id, window.setTimeout(() => dismissToast(id), 3600))
    },
    [dismissToast],
  )

  const addToCart = useCallback(
    (slug: string, qty = 1, opts?: { openDrawer?: boolean }) => {
      const product = productBySlug(slug)
      if (!product) return
      dispatch({ type: 'add', slug, qty })
      if (opts?.openDrawer) setCartOpen(true)
      else pushToast({ kind: 'cart', title: 'Added to your bag', body: qty > 1 ? `${qty} × ${product.name}` : product.name, product })
    },
    [pushToast],
  )

  const toggleWish = useCallback(
    (slug: string) => {
      const product = productBySlug(slug)
      if (!product) return
      const wasWished = state.wishlist.includes(slug)
      dispatch({ type: 'toggleWish', slug })
      pushToast({ kind: 'wish', title: wasWished ? 'Removed from wishlist' : 'Saved to wishlist', body: product.name, product })
    },
    [pushToast, state.wishlist],
  )

  const value = useMemo<ShopContextValue>(() => {
    const lines = state.cart
      .map((l) => {
        const product = productBySlug(l.slug)
        return product ? { product, qty: l.qty, lineTotal: product.price * l.qty } : null
      })
      .filter((l): l is NonNullable<typeof l> => l !== null)
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.lineTotal, 0),
      wishlist: state.wishlist,
      isWished: (slug) => state.wishlist.includes(slug),
      addToCart,
      setQty: (slug, qty) => dispatch({ type: 'setQty', slug, qty }),
      removeFromCart: (slug) => dispatch({ type: 'remove', slug }),
      clearCart: () => dispatch({ type: 'clear' }),
      toggleWish,
      cartOpen,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      toasts,
      pushToast,
      dismissToast,
    }
  }, [state, addToCart, toggleWish, cartOpen, toasts, pushToast, dismissToast])

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useShop() {
  const ctx = useContext(ShopContext)
  if (!ctx) throw new Error('useShop must be used inside ShopProvider')
  return ctx
}
