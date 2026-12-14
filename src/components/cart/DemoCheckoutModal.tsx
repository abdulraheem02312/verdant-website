import { ShieldCheck } from 'lucide-react'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import { useShop } from '../../context/ShopContext'
import { formatPrice } from '../../utils/format'

/** Clear, honest demo checkout: explains that no payment is taken and no order is placed. */
export function DemoCheckoutModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { subtotal, count, clearCart, closeCart } = useShop()
  return (
    <Modal open={open} onClose={onClose} title="Demo checkout">
      <div className="mt-4 flex items-start gap-3 rounded-2xl bg-mint p-4">
        <ShieldCheck className="mt-0.5 shrink-0 text-forest" size={22} aria-hidden="true" />
        <p className="text-[0.95rem] leading-relaxed text-ink">
          VERDANT is a demonstration store. There is no payment step, nothing is charged and no order is placed or shipped.
        </p>
      </div>
      <dl className="mt-6 space-y-2 text-[0.95rem]">
        <div className="flex justify-between">
          <dt className="text-moss-ink">Items in your bag</dt>
          <dd className="font-semibold">{count}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-moss-ink">Subtotal</dt>
          <dd className="font-semibold">{formatPrice(subtotal)}</dd>
        </div>
      </dl>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button variant="primary" onClick={onClose} block data-autofocus>
          Keep browsing
        </Button>
        <Button
          variant="secondary"
          icon={false}
          block
          onClick={() => {
            clearCart()
            onClose()
            closeCart()
          }}
        >
          Empty the bag
        </Button>
      </div>
    </Modal>
  )
}
