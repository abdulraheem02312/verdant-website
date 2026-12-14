import { useId } from 'react'
import { LogoMark } from '../brand/Logo'

/** Slowly rotating circular text with the leaf mark at its centre. Decorative. */
export function CircleBadge({ text = 'Bring your space to life · VERDANT · ', className = '', markClassName = 'text-lime' }: { text?: string; className?: string; markClassName?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <div className={`relative aspect-square ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow">
        <defs>
          <path id={`circle-${id}`} d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0" />
        </defs>
        <text className="fill-current" style={{ fontFamily: 'var(--font-sans)', fontSize: 15.5, fontWeight: 650, letterSpacing: '0.28em', textTransform: 'uppercase' }}>
          <textPath href={`#circle-${id}`} textLength="486" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <LogoMark className={`absolute left-1/2 top-1/2 h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 ${markClassName}`} />
    </div>
  )
}
