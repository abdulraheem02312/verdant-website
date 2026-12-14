import { useId } from 'react'

/** Leaf outline and the "V" vein cut. Shared by the logo, favicon and decorative marks. */
export const LEAF_PATH =
  'M24 3C35.6 11 39.2 21.4 37.3 29.6C35.7 36.6 30.6 41.7 24 45C17.4 41.7 12.3 36.6 10.7 29.6C8.8 21.4 12.4 11 24 3Z'
export const V_CUT = 'M15.6 17.2 L24 33.4 L32.4 17.2'

type MarkProps = { className?: string; title?: string }

/** The VERDANT symbol: an upright leaf whose midrib is cut as a V in negative space. */
export function LogoMark({ className, title }: MarkProps) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="currentColor"
    >
      <defs>
        <mask id={`vcut-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48">
          <rect width="48" height="48" fill="#fff" />
          <path d={V_CUT} fill="none" stroke="#000" strokeWidth="2.9" strokeLinecap="round" strokeLinejoin="round" />
        </mask>
      </defs>
      <path d={LEAF_PATH} mask={`url(#vcut-${id})`} />
    </svg>
  )
}

type LogoProps = {
  className?: string
  /** Size of the wordmark text; the mark scales with it. */
  size?: 'sm' | 'md' | 'lg'
  /** Hide the symbol, e.g. inside very tight spaces. */
  wordOnly?: boolean
}

const sizes = {
  sm: { mark: 'h-6 w-6', word: 'text-[1.02rem]' },
  md: { mark: 'h-7 w-7 md:h-8 md:w-8', word: 'text-[1.12rem] md:text-[1.3rem]' },
  lg: { mark: 'h-11 w-11', word: 'text-[1.9rem]' },
}

/** Symbol plus wordmark. Inherits colour from `currentColor`, so it works on light and dark grounds. */
export function Logo({ className = '', size = 'md', wordOnly = false }: LogoProps) {
  const s = sizes[size]
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {!wordOnly && <LogoMark className={`${s.mark} shrink-0`} />}
      <span
        className={`font-serif leading-none tracking-[0.17em] ${s.word}`}
        style={{ marginRight: '-0.17em' }}
      >
        VERDANT
      </span>
    </span>
  )
}
