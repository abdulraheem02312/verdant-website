import type { ReactNode } from 'react'
import { useMagnetic } from '../../hooks/useMagnetic'

/** Wraps a call to action so it leans towards the cursor (see useMagnetic). */
export function Magnetic({ children, strength = 0.25, className = 'inline-block' }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useMagnetic<HTMLDivElement>(strength)
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
