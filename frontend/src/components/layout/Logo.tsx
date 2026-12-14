import React from 'react'

import { BRAND } from '../../shared/laundry/brand'

type Props = { tone?: 'dark' | 'light'; className?: string }

/**
 * Typographic placeholder lockup. Swap BRAND.wordmark (or replace this
 * component's contents with an SVG) once the name is confirmed.
 */
export function Logo({ tone = 'dark', className = '' }: Props) {
  const main = tone === 'dark' ? 'text-forest' : 'text-ivory'
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className={`font-display text-[1.6rem] font-medium tracking-tight whitespace-nowrap ${main}`}>
        {BRAND.wordmark}
      </span>
      <span className="mt-1 text-[0.62rem] font-semibold tracking-[0.22em] text-gold uppercase whitespace-nowrap">
        {BRAND.tagline}
      </span>
    </span>
  )
}
