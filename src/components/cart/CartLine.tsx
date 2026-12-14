import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { Trash2 } from 'lucide-react'
import type { Product } from '../../data/types'
import { useShop } from '../../context/ShopContext'
import { Img } from '../ui/Img'
import { QuantityStepper } from '../ui/QuantityStepper'
import { formatPrice } from '../../utils/format'
import { categoryLabel } from '../../data/categories'

type Props = { product: Product; qty: number; lineTotal: number; onNavigate?: () => void; large?: boolean }

export function CartLine({ product, qty, lineTotal, onNavigate, large }: Props) {
  const { setQty, removeFromCart } = useShop()
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 40, transition: { duration: 0.3 } }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`flex gap-4 ${large ? 'py-6 sm:gap-6' : 'py-5'}`}
    >
      <Link to={`/product/${product.slug}`} onClick={onNavigate} className={`frame zoom-on-hover shrink-0 !rounded-2xl ${large ? 'aspect-[4/5] w-[84px] sm:w-32' : 'aspect-[4/5] w-[84px]'}`}>
        <Img src={product.image} alt={product.alt} sizes="128px" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="eyebrow text-[0.64rem] text-moss-ink">{categoryLabel(product.category)}</p>
            <Link to={`/product/${product.slug}`} onClick={onNavigate} className={`link-underline mt-1 font-serif leading-tight ${large ? 'text-[1.45rem]' : 'text-[1.15rem]'}`}>
              {product.name}
            </Link>
            <p className="mt-0.5 text-[0.82rem] text-moss-ink">{formatPrice(product.price)} each</p>
          </div>
          <p className="shrink-0 font-semibold tabular-nums">{formatPrice(lineTotal)}</p>
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-3">
          <QuantityStepper size="sm" value={qty} onChange={(n) => setQty(product.slug, n)} label={`Quantity of ${product.name}`} />
          <button
            type="button"
            onClick={() => removeFromCart(product.slug)}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[0.8rem] font-semibold text-moss-ink transition-colors hover:bg-clay/30 hover:text-ink"
            aria-label={`Remove ${product.name} from bag`}
          >
            <Trash2 size={15} /> Remove
          </button>
        </div>
      </div>
    </motion.li>
  )
}
