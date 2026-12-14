import { motion } from 'motion/react'
import { Heart } from 'lucide-react'
import { useShop } from '../../context/ShopContext'

type Props = { slug: string; name: string; className?: string; size?: 'sm' | 'md' }

/** Heart toggle with a small pop when saved. */
export function WishlistButton({ slug, name, className = '', size = 'sm' }: Props) {
  const { isWished, toggleWish } = useShop()
  const on = isWished(slug)
  const dim = size === 'sm' ? 'h-10 w-10' : 'h-[54px] w-[54px]'
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleWish(slug)
      }}
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      className={`grid ${dim} place-items-center rounded-full bg-white/90 text-forest shadow-[0_4px_14px_-6px_rgb(25_43_36/0.35)] backdrop-blur transition-colors hover:bg-white ${className}`}
    >
      <motion.span key={String(on)} initial={{ scale: on ? 0.4 : 1 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 600, damping: 14 }}>
        <Heart size={size === 'sm' ? 17 : 20} strokeWidth={2} fill={on ? 'currentColor' : 'none'} className={on ? 'text-forest' : ''} />
      </motion.span>
    </button>
  )
}
