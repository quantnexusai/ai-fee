'use client'

import { useState } from 'react'
import AuthModal from '@/components/AuthModal'
import { useAuth } from '@/lib/auth-context'
import Link from 'next/link'

export default function HeroSection() {
  const { user } = useAuth()
  const [authOpen, setAuthOpen] = useState(false)

  return (
    <>
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Breathing gradient background */}
        <div className="absolute inset-0 gradient-breathe" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-sage-500/5 rounded-full blur-3xl animate-breathe" />
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-terracotta-500/5 rounded-full blur-3xl animate-breathe" style={{ animationDelay: '3s' }} />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          {/* Overline label */}
          <p className="label mb-6 animate-fade-in">a new way to support creators</p>

          {/* Main heading */}
          <h1 className="font-display text-display-lg md:text-display-xl text-ink-900 mb-6 opacity-0 animate-fade-rise" style={{ animationDelay: '0.1s' }}>
            Support the creators<br />who inspire you
          </h1>

          {/* Subtitle */}
          <p className="font-body text-lg md:text-xl text-ink-400 max-w-2xl mx-auto mb-10 leading-relaxed opacity-0 animate-fade-rise" style={{ animationDelay: '0.25s' }}>
            AiFee makes it simple to give back to artists, writers, and makers you love —
            with donations, digital products, and community.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-rise" style={{ animationDelay: '0.4s' }}>
            {user ? (
              <>
                <Link href="/dashboard" className="btn-primary btn-lg">go to dashboard</Link>
                <Link href="/about" className="btn-secondary btn-lg">learn more</Link>
              </>
            ) : (
              <>
                <button onClick={() => setAuthOpen(true)} className="btn-primary btn-lg">
                  start your page
                </button>
                <Link href="/about" className="btn-secondary btn-lg">learn more</Link>
              </>
            )}
          </div>

          {/* Stats line */}
          <div className="mt-16 flex items-center justify-center gap-8 md:gap-12 opacity-0 animate-fade-rise" style={{ animationDelay: '0.6s' }}>
            <div className="text-center">
              <p className="font-display text-2xl md:text-3xl text-ink-900">1,200+</p>
              <p className="label mt-1">creators</p>
            </div>
            <div className="w-px h-10 bg-paper-400" />
            <div className="text-center">
              <p className="font-display text-2xl md:text-3xl text-ink-900">$50K+</p>
              <p className="label mt-1">donated</p>
            </div>
            <div className="w-px h-10 bg-paper-400" />
            <div className="text-center">
              <p className="font-display text-2xl md:text-3xl text-ink-900">8,000+</p>
              <p className="label mt-1">supporters</p>
            </div>
          </div>
        </div>
      </section>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} initialMode="signup" />
    </>
  )
}
