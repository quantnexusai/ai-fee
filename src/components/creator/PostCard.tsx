'use client'

import { useState } from 'react'
import { Heart, MessageCircle } from 'lucide-react'
import { formatRelativeTime, getInitials } from '@/lib/utils'
import type { Post, Profile } from '@/lib/types'

interface PostCardProps {
  post: Post
  creator?: Profile
}

export default function PostCard({ post, creator }: PostCardProps) {
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(post.like_count || 0)

  const toggleLike = () => {
    setLiked(!liked)
    setLikeCount(prev => liked ? prev - 1 : prev + 1)
  }

  return (
    <div className="card">
      {/* Author info */}
      {creator && (
        <div className="flex items-center gap-3 mb-4">
          <div className="avatar avatar-sm">
            {getInitials(creator.first_name, creator.last_name)}
          </div>
          <div>
            <p className="font-body text-sm font-medium text-ink-900">
              {creator.first_name} {creator.last_name}
            </p>
            <p className="font-body text-xs text-ink-300">
              {formatRelativeTime(post.created_at)}
            </p>
          </div>
        </div>
      )}

      {/* Post body */}
      <p className="font-body text-sm text-ink-700 leading-relaxed whitespace-pre-line">
        {post.description}
      </p>

      {/* Actions */}
      <div className="flex items-center gap-6 mt-5 pt-4 border-t border-paper-300">
        <button
          onClick={toggleLike}
          className={`flex items-center gap-1.5 text-sm font-body transition-colors ${
            liked ? 'text-terracotta-500' : 'text-ink-300 hover:text-terracotta-500'
          }`}
        >
          <Heart className={`h-4 w-4 ${liked ? 'fill-current' : ''}`} />
          {likeCount}
        </button>
        <span className="flex items-center gap-1.5 text-sm font-body text-ink-300">
          <MessageCircle className="h-4 w-4" />
          {post.comment_count || 0}
        </span>
      </div>
    </div>
  )
}
