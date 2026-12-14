import { Minus, Plus } from 'lucide-react'

type Props = {
  value: number
  onChange: (n: number) => void
  min?: number
  max?: number
  label: string
  size?: 'sm' | 'md'
}

/** Accessible quantity control: two buttons and a live value. */
export function QuantityStepper({ value, onChange, min = 1, max = 20, label, size = 'md' }: Props) {
  const h = size === 'sm' ? 'h-10' : 'h-[54px]'
  const btn = size === 'sm' ? 'w-9' : 'w-12'
  return (
    <div className={`inline-flex ${h} items-center rounded-full bg-white shadow-[inset_0_0_0_1.5px_rgb(25_43_36/0.12)]`} role="group" aria-label={label}>
      <button
        type="button"
        className={`grid h-full ${btn} place-items-center rounded-full text-forest transition-colors hover:bg-mint disabled:opacity-30`}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <Minus size={16} strokeWidth={2.2} />
      </button>
      <output className={`min-w-7 text-center font-semibold tabular-nums ${size === 'sm' ? 'text-sm' : ''}`} aria-live="polite">
        {value}
      </output>
      <button
        type="button"
        className={`grid h-full ${btn} place-items-center rounded-full text-forest transition-colors hover:bg-mint disabled:opacity-30`}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <Plus size={16} strokeWidth={2.2} />
      </button>
    </div>
  )
}
