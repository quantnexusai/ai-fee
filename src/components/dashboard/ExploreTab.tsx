'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { isDemoMode, demoCreators } from '@/lib/demo-data'
import { supabase } from '@/lib/supabase'
import { getInitials, formatCurrency } from '@/lib/utils'
import { Search } from 'lucide-react'
import type { Profile } from '@/lib/types'

export default function ExploreTab() {
  const [creators, setCreators] = useState<Profile[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (isDemoMode()) {
      setCreators(demoCreators)
      setLoading(false)
      return
    }

    const fetchCreators = async () => {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('can_accept_payments', true)
        .order('created_at', { ascending: false })
        .limit(20)

      if (data) setCreators(data)
      setLoading(false)
    }

    fetchCreators()
  }, [])

  const filtered = creators.filter((c) => {
    const query = search.toLowerCase()
    return (
      !query ||
      c.username?.toLowerCase().includes(query) ||
      c.first_name?.toLowerCase().includes(query) ||
      c.last_name?.toLowerCase().includes(query) ||
      c.about_me?.toLowerCase().includes(query)
    )
  })

  return (
    <div>
      {/* Search */}
      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-300" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search creators..."
          className="input pl-11"
        />
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="w-12 h-12 bg-paper-300 rounded-full mb-3" />
              <div className="h-4 bg-paper-300 w-2/3 mb-2" />
              <div className="h-3 bg-paper-300 w-1/3 mb-3" />
              <div className="h-3 bg-paper-300 w-full" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12">
          <p className="font-body text-sm text-ink-300">No creators found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((creator) => (
            <Link
              key={creator.id}
              href={`/user/${creator.username}`}
              className="card-hover group"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="avatar avatar-md group-hover:bg-terracotta-100 transition-colors">
                  {getInitials(creator.first_name, creator.last_name)}
                </div>
                <div>
                  <h3 className="font-display text-base text-ink-900">
                    {creator.first_name} {creator.last_name}
                  </h3>
                  <p className="font-body text-xs text-ink-400">@{creator.username}</p>
                </div>
              </div>
              <p className="font-body text-sm text-ink-500 line-clamp-2 leading-relaxed mb-3">
                {creator.about_me || 'No bio yet.'}
              </p>
              <p className="font-body text-xs text-ink-300">
                from {formatCurrency(creator.min_donation_price)}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
