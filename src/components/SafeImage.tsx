'use client'

import Image, { ImageProps } from 'next/image'
import { useMemo, useState } from 'react'

type SafeImageProps = Omit<ImageProps, 'onError'> & {
  src: ImageProps['src']
  alt: string
  fallbackSrc?: string
}

export default function SafeImage({
  src,
  alt,
  fallbackSrc = '/images/fallback-food.png',
  onLoad,
  ...rest
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false)

  const resolvedSrc = useMemo(() => {
    if (hasError) return fallbackSrc
    return src
  }, [fallbackSrc, hasError, src])

  const isRemote = typeof resolvedSrc === 'string' && resolvedSrc.startsWith('http')

  return (
    <Image
      {...rest}
      src={resolvedSrc}
      alt={alt}
      unoptimized={isRemote}
      onLoad={onLoad}
      onError={(e) => {
        // Avoid an infinite fallback loop: only switch once.
        if (typeof resolvedSrc === 'string' && resolvedSrc === fallbackSrc) {
          return
        }
        setHasError(true)
        // Best-effort fallback for environments where onError provides an img element.
        // (Next/Image may not expose `currentTarget.src` reliably, but this is harmless.)
        try {
          const target = e.currentTarget as HTMLImageElement
          if (target?.src) target.src = fallbackSrc
        } catch {
          // ignore
        }
      }}
    />
  )
}


