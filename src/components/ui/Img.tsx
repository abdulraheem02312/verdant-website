import type { CSSProperties } from 'react'
import manifest from '../../data/image-manifest.json'
import { asset } from '../../utils/asset'

type ManifestEntry = { w: number; h: number; placeholder?: boolean }
const images = manifest as Record<string, ManifestEntry>

type ImgProps = {
  /** Base path inside /public/images without extension, e.g. "products/olive-tree". */
  src: string
  alt: string
  /** The sizes attribute: how wide the image renders at each breakpoint. */
  sizes?: string
  /** Above-the-fold images load eagerly with high priority. */
  priority?: boolean
  className?: string
  style?: CSSProperties
  /** object-position helper, e.g. "50% 30%". */
  position?: string
}

/** Responsive WebP image with intrinsic width and height (prevents layout shift). */
export function Img({ src, alt, sizes = '(max-width: 768px) 100vw, 50vw', priority = false, className = '', style, position }: ImgProps) {
  const meta = images[src] ?? { w: 1200, h: 1200 }
  const smW = Math.min(720, meta.w)
  return (
    <img
      src={asset(`images/${src}.webp`)}
      srcSet={`${asset(`images/${src}-sm.webp`)} ${smW}w, ${asset(`images/${src}.webp`)} ${meta.w}w`}
      sizes={sizes}
      width={meta.w}
      height={meta.h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      draggable={false}
      className={className}
      style={position ? { objectPosition: position, ...style } : style}
    />
  )
}
