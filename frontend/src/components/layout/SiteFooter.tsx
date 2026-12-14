import React from 'react'

import { Logo } from './Logo'
import { NAV_LINKS } from './SiteHeader'
import { BRAND, mailLink, telLink, whatsappLink } from '../../shared/laundry/brand'
import { SERVICES } from '../../shared/laundry/content'

type Props = {
  onNavigate?: (sectionId: string) => void
  onBook?: (serviceId?: string) => void
}

export function SiteFooter({ onNavigate, onBook }: Props) {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-forest-deep text-ivory">
      <div className="mx-auto max-w-[1320px] px-5 pt-20 pb-10 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo tone="light" />
            <p className="mt-6 font-display text-2xl leading-snug text-ivory/90 italic">
              {BRAND.positioning}
            </p>
          </div>

          <div>
            <h3 className="text-[0.7rem] font-semibold tracking-[0.2em] text-gold uppercase">Services</h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => onBook?.(s.id)}
                    className="text-left transition-colors duration-150 hover:text-ivory"
                  >
                    {s.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.7rem] font-semibold tracking-[0.2em] text-gold uppercase">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate?.(l.id)}
                    className="transition-colors duration-150 hover:text-ivory"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <address className="not-italic">
            <h3 className="text-[0.7rem] font-semibold tracking-[0.2em] text-gold uppercase">Visit & reach us</h3>
            <ul className="mt-5 space-y-3 text-sm text-ivory/75">
              <li>{BRAND.address}</li>
              <li>
                <a href={telLink} className="transition-colors duration-150 hover:text-ivory">
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink(`Hello ${BRAND.name}, I'd like to ask about your laundry services.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors duration-150 hover:text-ivory"
                >
                  WhatsApp {BRAND.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={mailLink} className="break-all transition-colors duration-150 hover:text-ivory">
                  {BRAND.email}
                </a>
              </li>
            </ul>
          </address>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-ivory/12 pt-8 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {BRAND.name}. Laundry, dry cleaning & garment care in Nairobi, Kenya.
          </p>
          <p>Proudly Kenyan-owned.</p>
        </div>
      </div>
    </footer>
  )
}
