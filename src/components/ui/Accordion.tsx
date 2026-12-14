import { useId, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'

type Item = { title: string; content: ReactNode }

/** Accessible accordion (button + region) with a smooth height animation. */
export function Accordion({ items, defaultOpen = 0, className = '' }: { items: Item[]; defaultOpen?: number | null; className?: string }) {
  const [open, setOpen] = useState<number | null>(defaultOpen)
  const base = useId()
  return (
    <div className={`divide-y divide-ink/10 border-y border-ink/10 ${className}`}>
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.title}>
            <h3>
              <button
                type="button"
                id={`${base}-h-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-p-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold text-ink"
              >
                {item.title}
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-500 ${isOpen ? 'rotate-45 bg-forest text-lime' : 'bg-mint text-forest'}`}>
                  <Plus size={16} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${base}-p-${i}`}
                  role="region"
                  aria-labelledby={`${base}-h-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 text-[0.95rem] leading-relaxed text-ink/75">{item.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
