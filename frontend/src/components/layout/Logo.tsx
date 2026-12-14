import React from 'react'

type Props = { tone?: 'dark' | 'light'; className?: string }

/** FreshSpin identity lockup. The icon and wordmark are kept as accessible text + SVG. */
export function Logo({ tone = 'dark', className = '' }: Props) {
  const wordmark = tone === 'dark' ? 'text-[#164A86]' : 'text-white'
  const laundry = tone === 'dark' ? 'text-[#258FC5]' : 'text-[#8BDCF7]'
  const tagline = tone === 'dark' ? 'text-[#64748B]' : 'text-white/65'

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img src="/freshspin-mark.svg" alt="" aria-hidden="true" className="size-11 shrink-0 object-contain sm:size-12" />
      <span className="flex min-w-0 flex-col leading-none">
        <span className={`whitespace-nowrap font-sans text-[1.45rem] font-extrabold tracking-[-0.055em] sm:text-[1.65rem] ${wordmark}`}>
          Fresh<span className="text-[#7650A5]">Spin</span>
        </span>
        <span className={`mt-1 text-[0.57rem] font-bold tracking-[0.25em] ${laundry}`}>LAUNDRY</span>
        <span className={`mt-1 text-[0.48rem] font-semibold tracking-[0.15em] ${tagline}`}>FRESH CLEAN CARE</span>
      </span>
    </span>
  )
}
