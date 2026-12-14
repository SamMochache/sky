import React, { useEffect } from 'react'

import { SiteHeader } from '../components/layout/SiteHeader'
import { SiteFooter } from '../components/layout/SiteFooter'
import { Seo } from '../components/layout/Seo'

import { Hero } from '../components/home/Hero'
import { BrandStatement } from '../components/home/BrandStatement'
import { Services } from '../components/home/Services'
import { HowItWorks } from '../components/home/HowItWorks'
import { WhyUs } from '../components/home/WhyUs'
import { Story } from '../components/home/Story'
import { Pricing } from '../components/home/Pricing'
import { LaundryPlans } from '../components/home/LaundryPlans'
import { Contact } from '../components/home/Contact'

type Props = Partial<typeof args> & {
  onBook?: (serviceId?: string) => void
  scrollTo?: string | null
  onScrolled?: () => void
}

export default function Home(props: Props) {
  const { contactState, menuOpen, onBook, scrollTo, onScrolled } = { ...args, ...props }

  const navigate = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  useEffect(() => {
    if (!scrollTo) return
    const t = window.setTimeout(() => {
      document.getElementById(scrollTo)?.scrollIntoView({ block: 'start' })
      onScrolled?.()
    }, 60)
    return () => window.clearTimeout(t)
  }, [scrollTo, onScrolled])

  return (
    <div className="min-h-full bg-ivory font-sans text-ink">
      <Seo
        title="Premium Laundry, Dry Cleaning & Garment Care in Nairobi"
        description="Thoughtful garment care in Nairobi: wash & fold, dry cleaning, professional ironing, bedding, delicates and collection & delivery for homes and businesses."
      />
      <SiteHeader
        onNavigate={navigate}
        onBook={() => onBook?.()}
        onHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        initiallyOpen={menuOpen}
      />
      <main>
        <Hero onBook={() => onBook?.()} onExplore={() => navigate('services')} />
        <BrandStatement />
        <Services onEnquire={(id) => onBook?.(id)} />
        <HowItWorks onBook={() => onBook?.()} />
        <WhyUs />
        <Story />
        <Pricing onEnquire={(id) => onBook?.(id)} />
        <LaundryPlans />
        <Contact key={contactState} initialState={contactState as ContactState} onBook={() => onBook?.()} />
      </main>
      <SiteFooter onNavigate={navigate} onBook={onBook} />
    </div>
  )
}

type ContactState = 'default' | 'error' | 'ready'

export const args = {
  contactState: 'default',
  menuOpen: false,
}

export const argTypes = {
  contactState: { control: 'select', options: ['default', 'error', 'ready'] },
  menuOpen: { control: 'boolean' },
}
