import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { ShieldCheck } from 'lucide-react'
import { useSeo } from '../hooks/useSeo'
import { useShop, FREE_DELIVERY_THRESHOLD } from '../context/ShopContext'
import { PageHeader } from '../components/layout/PageHeader'
import { CartLine } from '../components/cart/CartLine'
import { FreeDeliveryMeter } from '../components/cart/FreeDeliveryMeter'
import { DemoCheckoutModal } from '../components/cart/DemoCheckoutModal'
import { ProductCarousel } from '../components/product/ProductCarousel'
import { Button } from '../components/ui/Button'
import { bestsellers } from '../data/products'
import { formatPrice } from '../utils/format'
import { LogoMark } from '../components/brand/Logo'

const DELIVERY_FEE = 8

export default function CartPage() {
  useSeo({ title: 'Your bag', description: 'Review the plants and pieces in your VERDANT bag.' })
  const { lines, count, subtotal } = useShop()
  const [checkout, setCheckout] = useState(false)
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE
  const suggestions = bestsellers.filter((p) => !lines.some((l) => l.product.slug === p.slug))

  return (
    <div className="pb-[clamp(72px,9vw,140px)]">
      <PageHeader eyebrow={`${count} item${count === 1 ? '' : 's'}`} title="Your *bag.*" crumbs={[{ label: 'Home', to: '/' }, { label: 'Bag' }]} />

      <div className="container-x mt-10 md:mt-14">
        {lines.length === 0 ? (
          <div className="grid place-items-center rounded-[var(--radius-panel)] bg-mint px-6 py-20 text-center">
            <LogoMark className="h-14 w-14 text-forest animate-leaf-sway" />
            <p className="mt-5 font-serif text-[2rem] leading-tight">Your bag is empty, for now.</p>
            <p className="mt-2 max-w-sm text-moss-ink">Start with a bestseller or let the plant finder suggest three plants that suit your space.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button to="/shop">Shop the collection</Button>
              <Button to="/plant-finder" variant="secondary">
                Plant finder
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="min-w-0 lg:col-span-7 xl:col-span-8">
              <FreeDeliveryMeter subtotal={subtotal} className="rounded-3xl bg-white p-5" />
              <ul className="mt-4 divide-y divide-ink/10">
                <AnimatePresence initial={false}>
                  {lines.map((l) => (
                    <CartLine key={l.product.slug} {...l} large />
                  ))}
                </AnimatePresence>
              </ul>
            </div>
            <aside className="min-w-0 lg:col-span-5 xl:col-span-4" aria-labelledby="summary-title">
              <div className="rounded-[var(--radius-panel)] bg-white p-6 sm:p-8 lg:sticky lg:top-[calc(var(--header-h)+28px)]">
                <h2 id="summary-title" className="font-serif text-[1.8rem]">
                  Summary
                </h2>
                <dl className="mt-6 space-y-3 text-[0.95rem]">
                  <div className="flex justify-between">
                    <dt className="text-moss-ink">Subtotal</dt>
                    <dd className="font-semibold tabular-nums">{formatPrice(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-moss-ink">Delivery</dt>
                    <dd className="font-semibold tabular-nums">{delivery === 0 ? 'Complimentary' : formatPrice(delivery)}</dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-ink/10 pt-4">
                    <dt className="font-semibold">Estimated total</dt>
                    <dd className="font-serif text-[2rem] leading-none tabular-nums">{formatPrice(subtotal + delivery)}</dd>
                  </div>
                </dl>
                <div className="mt-7">
                  <Button onClick={() => setCheckout(true)} block>
                    Demo checkout
                  </Button>
                </div>
                <p className="mt-4 flex items-start gap-2 text-[0.82rem] leading-snug text-moss-ink">
                  <ShieldCheck size={16} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                  Demo store: there is no payment step and no order is placed.
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>

      {suggestions.length > 0 && (
        <section className="container-x mt-20 md:mt-28" aria-labelledby="cart-suggest">
          <p className="eyebrow text-forest">Complete the corner</p>
          <h2 id="cart-suggest" className="text-h2 mt-3">
            Loved by our <span className="italic">studio.</span>
          </h2>
          <div className="mt-10">
            <ProductCarousel products={suggestions} label="Suggested products" />
          </div>
        </section>
      )}
      <DemoCheckoutModal open={checkout} onClose={() => setCheckout(false)} />
    </div>
  )
}
