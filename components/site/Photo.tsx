import type { CSSProperties } from 'react'
import { photos } from '@/lib/photos'

type Reveal = 'clip' | 'up' | 'fade' | 'none'

type PhotoProps = {
  slot: string
  alt: string
  /** Classes for the .photo-placeholder element (aspect ratio + hover zoom). */
  className: string
  /** Classes for the overflow wrapper around the placeholder. */
  wrapClassName?: string
  reveal?: Reveal
  style?: CSSProperties
  wrapStyle?: CSSProperties
  eager?: boolean
}

export default function Photo({
  slot,
  alt,
  className,
  wrapClassName = '',
  reveal = 'clip',
  style,
  wrapStyle,
  eager = false,
}: PhotoProps) {
  return (
    <div
      className={wrapClassName || undefined}
      data-reveal={reveal === 'none' ? undefined : reveal}
      style={wrapStyle}
    >
      <div className={`photo-placeholder ${className}`} data-photo-slot={slot}>
        <img
          className="photo-img"
          src={photos[slot]}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          style={style}
        />
      </div>
    </div>
  )
}
