import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Expand } from 'lucide-react'
import { AnimatedSection } from '../../components/motion/AnimatedSection'
import { SplitText } from '../../components/motion/SplitText'
import { Img } from '../../components/ui/Img'
import { Modal } from '../../components/ui/Modal'
import { Button } from '../../components/ui/Button'
import { InstagramIcon, PinterestIcon } from '../../components/brand/SocialIcons'
import { communityShots } from '../../data/content'
import { productBySlug } from '../../data/products'
import { formatPrice } from '../../utils/format'

const layout = [
  'col-span-2 row-span-2 md:col-span-2 md:row-span-2',
  'col-span-1 row-span-1',
  'col-span-1 row-span-2',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1 md:col-span-2',
  'col-span-1 row-span-1 md:col-span-2',
]

/** 12: Community-style gallery. Rooms styled by the studio; opens in a lightbox with the plant to shop. */
export function CommunityGallery() {
  const [open, setOpen] = useState<number | null>(null)
  const shot = open !== null ? communityShots[open] : null
  const product = shot ? productBySlug(shot.product) : null

  return (
    <AnimatedSection className="section-y" aria-labelledby="community-title">
      <div className="container-x">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-forest" data-reveal>
              N° 11 · Community
            </p>
            <SplitText id="community-title" className="text-h2 mt-4" text="Growing *together.*" />
          </div>
          <p className="max-w-md text-moss-ink" data-reveal>
            Rooms styled by the VERDANT studio to show how our plants live in everyday spaces. Share your own corner with <span className="font-semibold text-forest">#GrowWithVerdant</span>.
          </p>
        </div>

        <ul className="mt-12 grid grid-flow-dense auto-rows-[clamp(140px,22vw,330px)] grid-cols-2 gap-3 md:mt-16 md:grid-cols-4 md:gap-5" data-reveal="tiles">
          {communityShots.map((s, i) => {
            const p = productBySlug(s.product)!
            return (
              <li key={s.image} className={layout[i]}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  className="group relative block h-full w-full overflow-hidden rounded-[var(--radius-card)] bg-mint text-left"
                  aria-label={`${s.title}, styled with ${p.name}. Open larger image`}
                >
                  <span className="frame zoom-on-hover absolute inset-0 !rounded-none">
                    <Img src={s.image} alt={s.alt} sizes="(max-width: 768px) 50vw, 25vw" />
                  </span>
                  <span className="on-dark absolute inset-0 flex flex-col justify-between bg-forest/0 p-4 text-canvas opacity-0 transition-all duration-500 group-hover:bg-forest/55 group-hover:opacity-100 group-focus-visible:bg-forest/55 group-focus-visible:opacity-100 sm:p-5">
                    <span className="flex justify-end gap-2" aria-hidden="true">
                      <InstagramIcon className="h-5 w-5 translate-y-2 transition-transform duration-500 group-hover:translate-y-0" />
                      <PinterestIcon className="h-5 w-5 translate-y-2 transition-transform delay-75 duration-500 group-hover:translate-y-0" />
                    </span>
                    <span>
                      <span className="block font-serif text-[1.15rem] leading-tight sm:text-[1.35rem]">{s.title}</span>
                      <span className="mt-1 flex items-center gap-1.5 text-[0.8rem] text-canvas/85">
                        <Expand size={13} /> Styled with {p.name}
                      </span>
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <Modal open={open !== null} onClose={() => setOpen(null)} title={shot?.title ?? 'Image'} hideTitle variant="lightbox">
        {shot && product && (
          <div className="grid overflow-hidden rounded-[28px] bg-canvas md:grid-cols-[1.4fr_1fr]">
            <div className="frame aspect-[4/5] !rounded-none md:aspect-auto md:min-h-[560px]">
              <Img src={shot.image} alt={shot.alt} sizes="(max-width: 768px) 92vw, 55vw" />
            </div>
            <div className="flex flex-col justify-end p-7 sm:p-9">
              <p className="eyebrow text-moss-ink">Styled by the VERDANT studio</p>
              <p className="mt-3 font-serif text-[2rem] leading-tight">{shot.title}</p>
              <div className="mt-6 flex items-center gap-4 rounded-2xl bg-white p-3">
                <span className="frame aspect-square w-16 shrink-0 !rounded-xl">
                  <Img src={product.image} alt="" sizes="64px" />
                </span>
                <span>
                  <Link to={`/product/${product.slug}`} onClick={() => setOpen(null)} className="link-underline font-serif text-lg">
                    {product.name}
                  </Link>
                  <span className="block text-sm text-moss-ink">{formatPrice(product.price)}</span>
                </span>
              </div>
              <div className="mt-6">
                <Button to={`/product/${product.slug}`} onClick={() => setOpen(null)} block>
                  Shop this plant
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </AnimatedSection>
  )
}
