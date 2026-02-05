'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { demoFollows, demoCreators } from '@/lib/demo-data'
import { getInitials } from '@/lib/utils'
import { UserMinus, Compass } from 'lucide-react'
import type { Profile } from '@/lib/types'

export default function FollowingTab() {
  const { profile, isDemo } = useAuth()
  const [unfollowed, setUnfollowed] = useState<Set<string>>(new Set())

  const follows = isDemo ? demoFollows.filter(f => f.follower_id === profile?.id) : []

  const followedCreators: Profile[] = follows
    .filter(f => !unfollowed.has(f.following_id))
    .map(f => demoCreators.find(c => c.id === f.following_id))
    .filter((c): c is Profile => c !== undefined)

  const handleUnfollow = (creatorId: string) => {
    setUnfollowed(prev => new Set(prev).add(creatorId))
  }

  return (
    <div>
      {followedCreators.length === 0 ? (
        <div className="text-center py-16">
          <Compass className="h-10 w-10 text-paper-400 mx-auto mb-4" />
          <h3 className="font-display text-lg text-ink-900 mb-2">Not following anyone yet</h3>
          <p className="font-body text-sm text-ink-400 mb-6">
            Discover creators you love and follow them to stay updated.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {followedCreators.map((creator) => (
            <div key={creator.id} className="card flex items-center justify-between">
              <Link href={`/user/${creator.username}`} className="flex items-center gap-3 min-w-0 flex-1 group">
                <div className="avatar avatar-md group-hover:bg-terracotta-100 transition-colors flex-shrink-0">
                  {getInitials(creator.first_name, creator.last_name)}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-base text-ink-900 group-hover:text-terracotta-600 transition-colors">
                    {creator.first_name} {creator.last_name}
                  </h3>
                  <p className="font-body text-xs text-ink-400">@{creator.username}</p>
                  <p className="font-body text-sm text-ink-500 line-clamp-1 mt-1">{creator.about_me}</p>
                </div>
              </Link>
              <button
                onClick={() => handleUnfollow(creator.id)}
                className="btn-ghost btn-sm flex-shrink-0 ml-4 text-ink-300 hover:text-red-500"
              >
                <UserMinus className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
