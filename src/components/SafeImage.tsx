'use client'

import Image, { ImageProps } from 'next/image'
import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

interface SafeImageProps extends Omit<ImageProps, 'onError'> {
  fallback?: string
  containerClassName?: string
}

export default function SafeImage({ 
  src, 
  alt, 
  className, 
  containerClassName,
  fallback = '/images/fallback-food.png',
  ...props 
}: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState(src || fallback)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    setImgSrc(src || fallback)
    setError(false)
    setIsLoading(true)
  }, [src, fallback])

  const resolvedSrc = error || !imgSrc ? fallback : imgSrc

  return (
    <div className={cn(
      'relative overflow-hidden bg-secondary-lighter', 
      props.fill ? 'h-full w-full' : '',
      containerClassName
    )}>
      <Image
        {...props}
        src={resolvedSrc}
        alt={alt}
        className={cn(
          'transition-all duration-500 ease-in-out',
          isLoading ? 'scale-110 blur-lg grayscale' : 'scale-100 blur-0 grayscale-0',
          className
        )}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setError(true)
          setIsLoading(false)
        }}
      />
      {isLoading && (
        <div className="absolute inset-0 animate-pulse bg-secondary/50" />
      )}
    </div>
  )
}
