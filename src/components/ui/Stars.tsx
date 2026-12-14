type StarsProps = { rating: number; className?: string; showValue?: boolean; size?: number }

const STAR = 'M12 2.6l2.75 5.94 6.5.73-4.84 4.4 1.33 6.41L12 16.84l-5.74 3.24 1.33-6.41-4.84-4.4 6.5-.73z'

/** Star rating with partial fill. The label is read once by screen readers. */
export function Stars({ rating, className = '', showValue = false, size = 14 }: StarsProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span className="relative inline-flex" role="img" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
        <span className="flex gap-[2px] text-forest/18" aria-hidden="true">
          {Array.from({ length: 5 }, (_, i) => (
            <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
              <path d={STAR} />
            </svg>
          ))}
        </span>
        <span className="absolute inset-0 flex gap-[2px] overflow-hidden text-forest" style={{ width: `${(rating / 5) * 100}%` }} aria-hidden="true">
          {Array.from({ length: 5 }, (_, i) => (
            <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
              <path d={STAR} />
            </svg>
          ))}
        </span>
      </span>
      {showValue && (
        <span className="text-[0.8rem] font-semibold text-ink/80" aria-hidden="true">
          {rating.toFixed(1)}
        </span>
      )}
    </span>
  )
}
