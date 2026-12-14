import type { QuizOption } from '../../data/quiz'

/** Minimal line icons drawn for the plant finder answers. */
export function QuizIcon({ name, className = '' }: { name: QuizOption['icon']; className?: string }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  const sun = (rays: number, r = 5) => (
    <>
      <circle cx="24" cy="24" r={r} {...common} />
      {Array.from({ length: rays }, (_, i) => {
        const a = (i / rays) * Math.PI * 2
        return <line key={i} x1={24 + Math.cos(a) * (r + 4)} y1={24 + Math.sin(a) * (r + 4)} x2={24 + Math.cos(a) * (r + 9)} y2={24 + Math.sin(a) * (r + 9)} {...common} />
      })}
    </>
  )
  const clock = (hand: number) => (
    <>
      <circle cx="24" cy="24" r="13" {...common} />
      <path d={`M24 24 L24 15`} {...common} />
      <path d={`M24 24 L${24 + Math.cos(hand) * 8} ${24 + Math.sin(hand) * 8}`} {...common} />
    </>
  )
  const pot = (h: number) => (
    <>
      <path d={`M17 38 h14 l-1.6 6 h-10.8z`} {...common} transform="translate(0 -6)" />
      <path d={`M24 32 V${32 - h}`} {...common} />
      <path d={`M24 ${32 - h * 0.55} c-6 -1 -8 -5 -8 -9 c5 0 8 3 8 9z`} {...common} />
      <path d={`M24 ${32 - h * 0.8} c6 -1 8 -5 8 -9 c-5 0 -8 3 -8 9z`} {...common} />
    </>
  )
  let body
  switch (name) {
    case 'sun-low':
      body = (
        <>
          <path d="M10 30 h28" {...common} />
          <path d="M16 30 a8 8 0 0 1 16 0" {...common} />
          <path d="M13 36 h22" {...common} opacity="0.5" />
        </>
      )
      break
    case 'sun-mid':
      body = sun(6, 6)
      break
    case 'sun-high':
      body = sun(10, 6)
      break
    case 'clock-1':
      body = clock(-Math.PI / 2 + 0.6)
      break
    case 'clock-2':
      body = clock(0)
      break
    case 'clock-3':
      body = clock(Math.PI / 2 + 0.6)
      break
    case 'size-s':
      body = pot(8)
      break
    case 'size-m':
      body = pot(14)
      break
    case 'size-l':
      body = pot(20)
      break
    case 'drop':
      body = (
        <>
          <path d="M24 9 C30 18 34 23 34 29 a10 10 0 0 1 -20 0 c0 -6 4 -11 10 -20z" {...common} />
          <path d="M19 30 a5 5 0 0 0 5 5" {...common} />
        </>
      )
      break
    case 'wave':
      body = (
        <>
          <path d="M9 20 c5 -5 10 5 15 0 s10 5 15 0" {...common} />
          <path d="M9 28 c5 -5 10 5 15 0 s10 5 15 0" {...common} />
        </>
      )
      break
    case 'dry':
      body = (
        <>
          <circle cx="24" cy="24" r="6" {...common} />
          <path d="M24 10 v4 M24 34 v4 M10 24 h4 M34 24 h4" {...common} />
          <path d="M14 14 l3 3 M31 31 l3 3 M14 34 l3 -3 M31 17 l3 -3" {...common} />
        </>
      )
      break
    case 'paw':
      body = (
        <>
          <ellipse cx="24" cy="30" rx="7" ry="6" {...common} />
          <circle cx="15" cy="21" r="3" {...common} />
          <circle cx="21" cy="15" r="3" {...common} />
          <circle cx="27" cy="15" r="3" {...common} />
          <circle cx="33" cy="21" r="3" {...common} />
        </>
      )
      break
    case 'no-paw':
      body = (
        <>
          <path d="M24 38 V22" {...common} />
          <path d="M24 30 c-7 -1 -10 -6 -10 -12 c6 0 10 4 10 12z" {...common} />
          <path d="M24 26 c7 -1 10 -6 10 -12 c-6 0 -10 4 -10 12z" {...common} />
        </>
      )
      break
  }
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {body}
    </svg>
  )
}
