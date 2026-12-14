import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { megaColumns } from '../../data/navigation'
import { productBySlug } from '../../data/products'
import { Img } from '../ui/Img'
import { formatPrice } from '../../utils/format'

const featured = productBySlug('olive-tree')!

/** Desktop mega menu for Shop: four category columns and a featured product. */
export function MegaMenu({ onNavigate, id }: { onNavigate: () => void; id: string }) {
  return (
    <motion.div
      id={id}
      className="absolute inset-x-0 top-full origin-top border-t border-ink/8 bg-canvas text-ink shadow-[0_30px_60px_-30px_rgb(25_43_36/0.35)]"
      initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
      animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
      exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container-x grid grid-cols-12 gap-8 py-10">
        <nav className="col-span-9 grid grid-cols-4 gap-6" aria-label="Shop categories">
          {megaColumns.map((col, i) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link to={col.to} onClick={onNavigate} className="group block">
                <div className="frame zoom-on-hover aspect-[4/3] !rounded-2xl">
                  <Img src={col.image} alt="" sizes="16vw" />
                </div>
                <p className="mt-4 flex items-center justify-between font-serif text-[1.35rem] leading-tight">
                  <span className="link-underline">{col.title}</span>
                  <ArrowUpRight size={18} className="text-moss-ink transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </p>
              </Link>
              <ul className="mt-3 space-y-1.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} onClick={onNavigate} className="link-underline text-[0.9rem] text-moss-ink hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </nav>
        <motion.div
          className="col-span-3"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link to={`/product/${featured.slug}`} onClick={onNavigate} className="group relative block h-full min-h-[260px] overflow-hidden rounded-2xl bg-forest text-canvas">
            <div className="absolute inset-0 opacity-90">
              <div className="frame zoom-on-hover h-full !rounded-none">
                <Img src={featured.image} alt="" sizes="22vw" />
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="eyebrow text-lime">Featured this season</p>
              <p className="mt-2 font-serif text-[1.7rem] leading-tight">{featured.name}</p>
              <p className="mt-1 text-sm text-canvas/75">
                {formatPrice(featured.price)} <span className="link-underline ml-2 text-canvas">Shop now</span>
              </p>
            </div>
          </Link>
        </motion.div>
      </div>
    </motion.div>
  )
}
