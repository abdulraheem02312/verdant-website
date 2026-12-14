import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useIsPresent } from 'motion/react'
import { ArrowRight, Search, X } from 'lucide-react'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { searchProducts } from '../../utils/search'
import { articles } from '../../data/journal'
import { Img } from '../ui/Img'
import { formatPrice } from '../../utils/format'
import { categoryLabel } from '../../data/categories'

const suggestions = ['Monstera', 'Pet friendly', 'Low light', 'Planter', 'Gift']

/** Full-width search sheet with instant product and journal results. */
export function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const dialog = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const present = useIsPresent()
  useFocusTrap(dialog, present, true)

  useEffect(() => {
    const t = window.setTimeout(() => input.current?.focus(), 80)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!present) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, present])

  const results = useMemo(() => (q.trim().length > 1 ? searchProducts(q).slice(0, 6) : []), [q])
  const stories = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (term.length < 2) return []
    return articles.filter((a) => `${a.title} ${a.dek}`.toLowerCase().includes(term)).slice(0, 2)
  }, [q])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!q.trim()) return
    onClose()
    navigate(`/shop?q=${encodeURIComponent(q.trim())}`)
  }

  return (
    <div ref={dialog} className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Search the shop">
      <motion.div className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        className="relative max-h-[100svh] overflow-y-auto bg-canvas shadow-2xl"
        initial={{ y: '-100%' }}
        animate={{ y: 0 }}
        exit={{ y: '-100%' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container-x py-6 md:py-10">
          <div className="flex items-center justify-between">
            <p className="eyebrow text-moss-ink">Search VERDANT</p>
            <button type="button" className="icon-btn bg-white text-forest hover:bg-mint" onClick={onClose} aria-label="Close search">
              <X />
            </button>
          </div>
          <form onSubmit={submit} role="search" className="mt-4 flex items-center gap-3 border-b-2 border-forest pb-3">
            <Search className="h-6 w-6 shrink-0 text-forest md:h-8 md:w-8" aria-hidden="true" />
            <label htmlFor="site-search" className="sr-only">
              Search plants, planters and care
            </label>
            <input
              ref={input}
              id="site-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search plants, planters, care…"
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent font-serif text-[clamp(1.6rem,4.5vw,3.4rem)] leading-tight text-ink placeholder:text-moss-ink/60 focus:outline-none"
            />
            <button type="submit" className="btn btn--primary btn--sm hidden sm:inline-flex" disabled={!q.trim()}>
              <span>See all</span>
              <span className="btn__icon" aria-hidden="true">
                <ArrowRight />
                <ArrowRight />
              </span>
            </button>
          </form>

          {q.trim().length < 2 ? (
            <div className="mt-6">
              <p className="text-sm text-moss-ink">Popular right now</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <button key={s} type="button" className="chip" onClick={() => setQ(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-8 grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="eyebrow text-moss-ink" aria-live="polite">
                  {results.length ? `${results.length} product${results.length > 1 ? 's' : ''}` : 'No products found'}
                </p>
                {results.length === 0 && <p className="mt-3 text-moss-ink">Try “fern”, “stone” or “pet friendly”, or browse the full shop.</p>}
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {results.map((p) => (
                    <li key={p.slug}>
                      <Link to={`/product/${p.slug}`} onClick={onClose} className="group flex items-center gap-4 rounded-2xl bg-white p-3 pr-5 transition-colors hover:bg-mint">
                        <div className="frame zoom-on-hover aspect-square w-16 shrink-0 !rounded-xl">
                          <Img src={p.image} alt="" sizes="64px" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-serif text-lg leading-tight">{p.name}</p>
                          <p className="text-xs text-moss-ink">{categoryLabel(p.category)}</p>
                        </div>
                        <span className="text-sm font-semibold">{formatPrice(p.price)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-4">
                <p className="eyebrow text-moss-ink">From the journal</p>
                {stories.length === 0 ? (
                  <p className="mt-3 text-sm text-moss-ink">No matching articles.</p>
                ) : (
                  <ul className="mt-4 space-y-3">
                    {stories.map((a) => (
                      <li key={a.slug}>
                        <Link to={`/journal/${a.slug}`} onClick={onClose} className="link-underline font-serif text-lg">
                          {a.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}
