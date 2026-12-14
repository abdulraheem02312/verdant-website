import { AnimatePresence, motion } from 'motion/react'
import { ShoppingBag } from 'lucide-react'
import { useSeo } from '../hooks/useSeo'
import { useShop } from '../context/ShopContext'
import { PageHeader } from '../components/layout/PageHeader'
import { ProductCard } from '../components/product/ProductCard'
import { Button } from '../components/ui/Button'
import { LogoMark } from '../components/brand/Logo'
import { productBySlug } from '../data/products'
import type { Product } from '../data/types'

export default function WishlistPage() {
  useSeo({ title: 'Wishlist', description: 'The plants and pieces you have saved at VERDANT.' })
  const { wishlist, addToCart, openCart } = useShop()
  const items = wishlist.map((s) => productBySlug(s)).filter((p): p is Product => p !== undefined)

  const addAll = () => {
    items.forEach((p) => addToCart(p.slug, 1, { openDrawer: true }))
    openCart()
  }

  return (
    <div className="pb-[clamp(72px,9vw,140px)]">
      <PageHeader
        eyebrow={`${items.length} saved`}
        title="Your *wishlist.*"
        intro={<p>Saved in this browser, so you can come back to them any time.</p>}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Wishlist' }]}
      />
      <div className="container-x mt-10 md:mt-14">
        {items.length === 0 ? (
          <div className="grid place-items-center rounded-[var(--radius-panel)] bg-mint px-6 py-20 text-center">
            <LogoMark className="h-14 w-14 text-forest animate-leaf-sway" />
            <p className="mt-5 font-serif text-[2rem] leading-tight">Nothing saved yet.</p>
            <p className="mt-2 max-w-sm text-moss-ink">Tap the heart on any plant or piece to keep it here.</p>
            <div className="mt-7">
              <Button to="/shop">Explore the collection</Button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex justify-end">
              <Button
                onClick={addAll}
                variant="secondary"
                size="sm"
                icon={
                  <>
                    <ShoppingBag />
                    <ShoppingBag />
                  </>
                }
              >
                Add all to bag
              </Button>
            </div>
            <ul className="mt-8 grid grid-cols-1 gap-x-5 gap-y-12 min-[480px]:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {items.map((p) => (
                  <motion.li key={p.slug} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                    <ProductCard product={p} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </>
        )}
      </div>
    </div>
  )
}
