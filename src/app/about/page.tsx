'use client'

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DemoBanner from '@/components/DemoBanner'
import ScrollReveal from '@/components/ScrollReveal'
import { useAuth } from '@/lib/auth-context'
import { Heart, Package, Users, Sparkles } from 'lucide-react'

const pillars = [
  {
    icon: Heart,
    title: 'Direct Support',
    description: 'Fans give directly to creators they love. No algorithms deciding who gets seen, no platform taking a big cut. Just people supporting people.',
  },
  {
    icon: Package,
    title: 'Digital Products',
    description: 'Sell what you make — ebooks, presets, sample packs, illustrations, templates. Set your own price and keep the earnings.',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Build a genuine connection with your supporters through posts, goals, and thank-you messages. Every interaction matters.',
  },
]

export default function AboutPage() {
  const { isDemo } = useAuth()

  return (
    <div className="min-h-screen flex flex-col">
      {isDemo && <DemoBanner />}
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="section">
          <div className="max-w-3xl mx-auto text-center">
            <p className="label mb-4">about aifee</p>
            <h1 className="font-display text-display-lg text-ink-900 mb-6">
              Generosity, grounded
            </h1>
            <p className="font-body text-lg text-ink-400 leading-relaxed">
              AiFee is built on the belief that supporting creators should feel as intentional
              and rewarding as the creative act itself. We&apos;re a financial platform that favors
              quiet confidence and organic trust over aggressive calls-to-action and digital noise.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="section-tight bg-paper-200/30">
          <div className="max-w-4xl mx-auto">
            <ScrollReveal>
              <div className="max-w-2xl mx-auto text-center">
                <p className="label mb-3">our mission</p>
                <h2 className="font-display text-display-sm text-ink-900 mb-6">
                  Every creator deserves a space that feels like home
                </h2>
                <p className="font-body text-ink-400 leading-relaxed mb-4">
                  We treat each creator&apos;s page like a beautifully designed independent magazine —
                  showcasing their work in a serene, intentional, and high-quality manner. The interface
                  is clean, with generous whitespace that creates an atmosphere of calm.
                </p>
                <p className="font-body text-ink-400 leading-relaxed">
                  Every feature, from the donation widget to the product listing, is considered, not fussy.
                  The experience feels solid, reliable, and trustworthy — especially in payment flows.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Pillars */}
        <section className="section">
          <div className="max-w-6xl mx-auto">
            <ScrollReveal>
              <div className="text-center mb-14">
                <p className="label mb-3">what we offer</p>
                <h2 className="font-display text-display-sm text-ink-900">
                  Three pillars of support
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pillars.map((pillar, index) => (
                <ScrollReveal key={pillar.title} delay={index * 150}>
                  <div className="card p-8 text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-paper-200 mb-6">
                      <pillar.icon className="h-6 w-6 text-terracotta-500" />
                    </div>
                    <h3 className="font-display text-xl text-ink-900 mb-3">{pillar.title}</h3>
                    <p className="font-body text-sm text-ink-400 leading-relaxed">{pillar.description}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* AI Features */}
        <section className="section-tight bg-paper-200/30">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal>
              <div className="inline-flex items-center justify-center w-14 h-14 bg-paper-300 mb-6">
                <Sparkles className="h-6 w-6 text-sage-500" />
              </div>
              <h2 className="font-display text-display-sm text-ink-900 mb-4">
                AI-powered writing assistant
              </h2>
              <p className="font-body text-ink-400 leading-relaxed">
                Powered by Claude AI, our built-in writing assistant helps you craft compelling bios,
                heartfelt thank-you messages, and engaging product descriptions. It&apos;s like having
                a thoughtful editor at your fingertips — warm, genuine, and always encouraging.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Open Source */}
        <section className="section">
          <div className="max-w-3xl mx-auto text-center">
            <ScrollReveal>
              <p className="label mb-3">open source</p>
              <h2 className="font-display text-display-sm text-ink-900 mb-6">
                Built in the open
              </h2>
              <p className="font-body text-ink-400 leading-relaxed mb-8">
                AiFee is open source and free to use. We believe the tools that empower
                creators should be accessible to everyone. Fork it, customize it, make it yours.
              </p>
              <a
                href="https://github.com/quantnexusai/ai-fee"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                view on github
              </a>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
