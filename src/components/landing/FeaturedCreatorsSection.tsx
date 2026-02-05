'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'
import { isDemoMode, demoCreators } from '@/lib/demo-data'
import { supabase } from '@/lib/supabase'
import { getInitials, formatCurrency } from '@/lib/utils'
import type { Profile } from '@/lib/types'
import { ArrowRight } from 'lucide-react'

export default function FeaturedCreatorsSection() {
  const [creators, setCreators] = useState<Profile[]>([])

  useEffect(() => {
    if (isDemoMode()) {
      setCreators(demoCreators.slice(0, 4))
      return
    }

    const fetchCreators = async () => {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('can_accept_payments', true)
        .limit(4)

      if (data) setCreators(data)
    }

    fetchCreators()
  }, [])

  if (creators.length === 0) return null

  return (
    <section className="section bg-paper-200/30">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="label mb-3">discover</p>
            <h2 className="font-display text-display-md text-ink-900">
              Creators worth supporting
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {creators.map((creator, index) => (
            <ScrollReveal key={creator.id} delay={index * 100}>
              <Link href={`/user/${creator.username}`} className="block card-hover group">
                <div className="text-center">
                  <div className="avatar avatar-lg mx-auto mb-4 group-hover:bg-terracotta-100 transition-colors">
                    {getInitials(creator.first_name, creator.last_name)}
                  </div>
                  <h3 className="font-display text-xl text-ink-900 mb-1">
                    {creator.first_name} {creator.last_name}
                  </h3>
                  <p className="text-sm text-ink-400 font-body mb-3">@{creator.username}</p>
                  <p className="text-sm text-ink-500 font-body line-clamp-2 mb-4 leading-relaxed">
                    {creator.about_me}
                  </p>
                  <p className="text-xs text-ink-300 font-body">
                    from {formatCurrency(creator.min_donation_price)}
                  </p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={500}>
          <div className="text-center mt-12">
            <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm text-terracotta-600 hover:text-terracotta-700 font-body transition-colors">
              explore all creators <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
