import { useEffect } from 'react'

import { BRAND } from '../../shared/laundry/brand'
import { SERVICES } from '../../shared/laundry/content'

type Props = { title: string; description: string }

/**
 * Sets the document title, meta description, Open Graph tags and
 * LocalBusiness structured data. In production, render these server-side
 * (e.g. Next.js metadata) so crawlers see them without JavaScript.
 */
export function Seo({ title, description }: Props) {
  useEffect(() => {
    document.title = `${title} | ${BRAND.name}`
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', `${title} | ${BRAND.name}`)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:locale', 'en_KE')

    const id = 'ld-local-business'
    let script = document.getElementById(id) as HTMLScriptElement | null
    if (!script) {
      script = document.createElement('script')
      script.id = id
      script.type = 'application/ld+json'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'DryCleaningOrLaundry',
      name: BRAND.name,
      description: BRAND.positioning,
      telephone: BRAND.phoneE164,
      address: {
        '@type': 'PostalAddress',
        streetAddress: BRAND.address,
        addressLocality: 'Nairobi',
        addressCountry: 'KE',
      },
      openingHours: 'Mo-Sa 08:00-20:00',
      areaServed: 'Nairobi',
      currenciesAccepted: 'KES',
      makesOffer: SERVICES.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, description: s.summary },
      })),
    })
  }, [title, description])

  return null
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}
