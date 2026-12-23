import { useState } from 'react'

type Props = {
  src: string
  alt: string
  /** Text shown in the box while the file is missing. */
  label: string
  className?: string
  eager?: boolean
}

/** An image that becomes a labelled box when its file is missing. */
export default function SmartImage({ src, alt, label, className = '', eager }: Props) {
  const [state, setState] = useState<'loading' | 'ok' | 'missing'>('loading')

  if (state === 'missing') {
    return (
      <span
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-b from-powder to-sky p-4 text-center text-sm font-medium text-ink ${className}`}
      >
        {label}
      </span>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setState('ok')}
      onError={() => setState('missing')}
      className={`${className} ${state === 'ok' ? 'opacity-100' : 'opacity-0'}`}
    />
  )
}
