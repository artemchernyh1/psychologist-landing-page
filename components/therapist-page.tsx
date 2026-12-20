'use client'

import { Header } from '@/components/sections/header'
import { Hero } from '@/components/sections/hero'
import { Concerns } from '@/components/sections/concerns'
import { Approach } from '@/components/sections/approach'
import { Process } from '@/components/sections/process'
import { SafeSpace } from '@/components/sections/safe-space'
import { Pricing } from '@/components/sections/pricing'
import { Reviews } from '@/components/sections/reviews'
import { Faq } from '@/components/sections/faq'
import { Contact } from '@/components/sections/contact'

export function TherapistPage() {
  return (
    <>
      <div className="fixed inset-0 pointer-events-none bg-grain opacity-[0.025] mix-blend-multiply z-50" />
      <Header />
      <main id="main" className="focus:outline-none overflow-hidden" tabIndex={-1}>
        <Hero />
        <Concerns />
        <Approach />
        <Process />
        <SafeSpace />
        <Pricing />
        <Reviews />
        <Faq />
        <Contact />
      </main>
    </>
  )
}
