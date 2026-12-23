import { useState } from 'react'

type Props = {
  src: string
  alt: string
  /** Text shown in the box while the file is missing. */
  label: string
  className?: string
  /** Extra classes for the placeholder box only (usually a width). */
  placeholderClassName?: string
  eager?: boolean
}

/** An image that becomes a labelled box when its file is missing. */
export default function SmartImage({ src, alt, label, className = '', placeholderClassName = '', eager }: Props) {
  const [state, setState] = useState<'loading' | 'ok' | 'missing'>('loading')

  if (state === 'missing') {
    return (
      <span
        role="img"
        aria-label={alt}
        className={`inline-flex items-center justify-center rounded-md border border-dashed border-pale/50 bg-navy/50 px-2 font-arcade text-[8px] leading-none text-pale ${className} ${placeholderClassName}`}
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
