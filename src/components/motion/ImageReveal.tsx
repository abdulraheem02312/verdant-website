import { Img } from '../ui/Img'

type Props = {
  src: string
  alt: string
  className?: string
  sizes?: string
  position?: string
  priority?: boolean
  /** Adds a slow zoom when the parent `.group` is hovered. */
  hoverZoom?: boolean
  /** Direction the mask opens from. */
  clip?: 'up' | 'down' | 'left' | 'right' | 'center'
  /** Scroll depth: how far the photo drifts inside its frame (0.06 subtle, 0.14 strong). */
  parallax?: number
}

/**
 * Image in a rounded frame that is revealed with a clip-path wipe when it scrolls into view.
 * Must live inside an <AnimatedSection> (or another scope that handles data-reveal="clip").
 */
export function ImageReveal({ src, alt, className = '', sizes, position, priority, hoverZoom = true, clip, parallax }: Props) {
  return (
    <div className={`frame ${hoverZoom ? 'zoom-on-hover' : ''} ${className}`} data-reveal="clip" data-clip={clip} data-parallax={parallax}>
      <Img src={src} alt={alt} sizes={sizes} position={position} priority={priority} />
    </div>
  )
}
