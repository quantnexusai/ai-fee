'use client'

import ScrollReveal from '@/components/ScrollReveal'
import { PenLine, Share2, Heart } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: PenLine,
    title: 'Create your page',
    description: 'Set up your creator profile in minutes. Add your bio, set a minimum donation, and start showcasing your work.',
  },
  {
    number: '02',
    icon: Share2,
    title: 'Share your work',
    description: 'Post updates, sell digital products, and set funding goals. Your supporters see everything in one beautiful place.',
  },
  {
    number: '03',
    icon: Heart,
    title: 'Receive support',
    description: 'Fans donate directly to you, buy your products, and help you reach your goals. Simple, transparent, and heartfelt.',
  },
]

export default function HowItWorksSection() {
  return (
    <section className="section">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="label mb-3">how it works</p>
            <h2 className="font-display text-display-md text-ink-900">
              Three simple steps
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {steps.map((step, index) => (
            <ScrollReveal key={step.number} delay={index * 150}>
              <div className="text-center md:text-left">
                {/* Large decorative number */}
                <p className="font-display text-8xl text-paper-300 leading-none mb-4">
                  {step.number}
                </p>
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-12 h-12 bg-paper-200 mb-4">
                  <step.icon className="h-5 w-5 text-terracotta-500" />
                </div>
                {/* Content */}
                <h3 className="font-display text-xl text-ink-900 mb-3">{step.title}</h3>
                <p className="font-body text-sm text-ink-400 leading-relaxed">{step.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
