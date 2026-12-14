import { motion } from 'motion/react'
import { Truck } from 'lucide-react'
import { FREE_DELIVERY_THRESHOLD } from '../../context/ShopContext'
import { formatPrice } from '../../utils/format'

/** Progress towards complimentary delivery. */
export function FreeDeliveryMeter({ subtotal, className = '' }: { subtotal: number; className?: string }) {
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal)
  const pct = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100)
  return (
    <div className={className}>
      <p className="flex items-center gap-2 text-[0.86rem] text-ink" aria-live="polite">
        <Truck size={16} className="shrink-0 text-forest" aria-hidden="true" />
        {remaining > 0 ? (
          <span>
            You are <strong className="font-semibold">{formatPrice(remaining)}</strong> away from complimentary delivery.
          </span>
        ) : (
          <span className="font-semibold">Complimentary delivery unlocked.</span>
        )}
      </p>
      <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-forest/10" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} aria-label="Progress to complimentary delivery">
        <motion.div className="h-full rounded-full bg-forest" initial={false} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} />
      </div>
    </div>
  )
}
