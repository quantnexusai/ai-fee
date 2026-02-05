'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DemoBanner from '@/components/DemoBanner'
import HeroSection from '@/components/landing/HeroSection'
import FeaturedCreatorsSection from '@/components/landing/FeaturedCreatorsSection'
import HowItWorksSection from '@/components/landing/HowItWorksSection'
import CTASection from '@/components/landing/CTASection'
import { useAuth } from '@/lib/auth-context'

export default function HomePage() {
  const { isDemo } = useAuth()

  return (
    <div className="min-h-screen flex flex-col">
      {isDemo && <DemoBanner />}
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturedCreatorsSection />
        <HowItWorksSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
