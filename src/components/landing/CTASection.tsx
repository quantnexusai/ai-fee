'use client'

import { useState } from 'react'
import ScrollReveal from '@/components/ScrollReveal'
import AuthModal from '@/components/AuthModal'
import { useAuth } from '@/lib/auth-context'
import Link from 'next/link'

export default function CTASection() {
  const { user } = useAuth()
  const [authOpen, setAuthOpen] = useState(false)

  return (
    <>
      <section className="section relative overflow-hidden">
        {/* Breathing background */}
        <div className="absolute inset-0 bg-paper-200/50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sage-500/5 rounded-full blur-3xl animate-breathe" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <p className="label mb-4">join the community</p>
            <h2 className="font-display text-display-md text-ink-900 mb-6">
              Ready to start creating?
            </h2>
            <p className="font-body text-lg text-ink-400 mb-10 leading-relaxed max-w-xl mx-auto">
              Set up your page in minutes. Share your work with the world and receive
              the support you deserve — no middleman, no fuss.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {user ? (
                <Link href="/dashboard" className="btn-primary btn-lg">go to dashboard</Link>
              ) : (
                <button onClick={() => setAuthOpen(true)} className="btn-primary btn-lg">
                  create your page
                </button>
              )}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div className="mt-14 flex items-center justify-center gap-6">
              <span className="text-xs text-ink-300 font-body">built with</span>
              <div className="flex items-center gap-4 text-xs text-ink-400 font-body">
                <span>Next.js</span>
                <span className="text-paper-500">·</span>
                <span>Claude AI</span>
                <span className="text-paper-500">·</span>
                <span>Supabase</span>
                <span className="text-paper-500">·</span>
                <span>Vercel</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} initialMode="signup" />
    </>
  )
}
