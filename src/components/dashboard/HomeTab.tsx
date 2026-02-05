'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { demoPayments, demoNotifications, demoPosts, demoProducts } from '@/lib/demo-data'
import { getInitials, formatCurrency, formatRelativeTime } from '@/lib/utils'
import { Sparkles, Heart, DollarSign, FileText, Package, Loader2 } from 'lucide-react'

export default function HomeTab() {
  const { profile, isDemo, updateProfile } = useAuth()
  const [editing, setEditing] = useState(false)
  const [aboutMe, setAboutMe] = useState(profile?.about_me || '')
  const [thankYou, setThankYou] = useState(profile?.thank_you_message || '')
  const [minPrice, setMinPrice] = useState(profile?.min_donation_price || 3)
  const [aiLoading, setAiLoading] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const receivedPayments = demoPayments.filter(p => p.beneficiary_id === profile?.id)
  const totalRevenue = receivedPayments.reduce((sum, p) => sum + p.amount, 0)
  const totalSupporters = new Set(receivedPayments.map(p => p.payee_id)).size
  const totalPosts = isDemo ? demoPosts.filter(p => p.user_id === profile?.id).length : 0
  const totalProducts = isDemo ? demoProducts.filter(p => p.user_id === profile?.id).length : 0

  const stats = [
    { label: 'supporters', value: totalSupporters, icon: Heart, color: 'text-terracotta-500' },
    { label: 'revenue', value: formatCurrency(totalRevenue), icon: DollarSign, color: 'text-sage-500' },
    { label: 'posts', value: totalPosts, icon: FileText, color: 'text-ink-500' },
    { label: 'products', value: totalProducts, icon: Package, color: 'text-ink-500' },
  ]

  const handleAISuggest = async (field: 'bio' | 'thank_you') => {
    setAiLoading(field)
    try {
      const res = await fetch('/api/claude', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: field === 'bio'
            ? `Write a creative bio for a creator named ${profile?.first_name}. Current bio: ${aboutMe}`
            : `Write a thank you message for supporters. Current message: ${thankYou}`,
          context: field === 'bio' ? 'bio' : 'thank_you',
        }),
      })
      const data = await res.json()
      const suggestion = data.response.replace(/^.*?:\s*\n\n"?|"?\s*$/g, '')
      if (field === 'bio') setAboutMe(suggestion)
      else setThankYou(suggestion)
    } catch {
      // Silently fail, keep current text
    } finally {
      setAiLoading(null)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    await updateProfile({
      about_me: aboutMe,
      thank_you_message: thankYou,
      min_donation_price: minPrice,
    })
    setSaving(false)
    setEditing(false)
  }

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="card flex items-center gap-3">
            <stat.icon className={`h-5 w-5 ${stat.color} flex-shrink-0`} />
            <div>
              <p className="font-display text-xl text-ink-900">{stat.value}</p>
              <p className="label">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Profile Card */}
      <div className="card p-8 mb-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="avatar avatar-lg">
              {getInitials(profile?.first_name || null, profile?.last_name || null)}
            </div>
            <div>
              <h2 className="font-display text-xl text-ink-900">
                {profile?.first_name} {profile?.last_name}
              </h2>
              <p className="font-body text-sm text-ink-400">@{profile?.username}</p>
            </div>
          </div>
          {!editing && (
            <button onClick={() => setEditing(true)} className="btn-outline btn-sm">
              edit profile
            </button>
          )}
        </div>

        {editing ? (
          <div className="space-y-5">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="field-label mb-0">About Me</label>
                <button
                  onClick={() => handleAISuggest('bio')}
                  disabled={aiLoading !== null}
                  className="flex items-center gap-1 text-xs text-sage-600 hover:text-sage-700 font-body transition-colors"
                >
                  {aiLoading === 'bio' ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                  ai suggest
                </button>
              </div>
              <textarea
                value={aboutMe}
                onChange={(e) => setAboutMe(e.target.value)}
                className="textarea"
                rows={4}
                placeholder="Tell the world about yourself and your work..."
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="field-label mb-0">Thank You Message</label>
                <button
                  onClick={() => handleAISuggest('thank_you')}
                  disabled={aiLoading !== null}
                  className="flex items-center gap-1 text-xs text-sage-600 hover:text-sage-700 font-body transition-colors"
                >
                  {aiLoading === 'thank_you' ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                  ai suggest
                </button>
              </div>
              <textarea
                value={thankYou}
                onChange={(e) => setThankYou(e.target.value)}
                className="textarea"
                rows={3}
                placeholder="What do you say to people who support you?"
              />
            </div>

            <div>
              <label className="field-label">Minimum Donation ({formatCurrency(minPrice)})</label>
              <input
                type="number"
                min={1}
                value={minPrice}
                onChange={(e) => setMinPrice(Number(e.target.value))}
                className="input w-32"
              />
            </div>

            <div className="flex gap-3">
              <button onClick={handleSave} disabled={saving} className="btn-primary">
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                save changes
              </button>
              <button onClick={() => setEditing(false)} className="btn-ghost">cancel</button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {profile?.about_me && (
              <div>
                <p className="label mb-1">about</p>
                <p className="font-body text-sm text-ink-600 leading-relaxed">{profile.about_me}</p>
              </div>
            )}
            {profile?.thank_you_message && (
              <div>
                <p className="label mb-1">thank you message</p>
                <p className="font-body text-sm text-ink-600 leading-relaxed">{profile.thank_you_message}</p>
              </div>
            )}
            <div>
              <p className="label mb-1">minimum donation</p>
              <p className="font-body text-sm text-ink-600">{formatCurrency(profile?.min_donation_price || 3)}</p>
            </div>
          </div>
        )}
      </div>

      {/* Recent Activity */}
      <div className="card p-8">
        <h3 className="font-display text-lg text-ink-900 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {(isDemo ? demoNotifications : []).slice(0, 5).map((notif) => (
            <div key={notif.id} className="flex items-center gap-3 py-2 border-b border-paper-300 last:border-0">
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${notif.is_read ? 'bg-paper-400' : 'bg-terracotta-500'}`} />
              <p className="font-body text-sm text-ink-600">
                {notif.type === 'donation' && 'You received a new donation'}
                {notif.type === 'comment' && 'Someone commented on your post'}
                {notif.type === 'like' && 'Someone liked your post'}
                {notif.type === 'follow' && 'You have a new follower'}
                {notif.type === 'purchase' && 'Someone purchased your product'}
              </p>
              <span className="font-body text-xs text-ink-300 flex-shrink-0 ml-auto">
                {formatRelativeTime(notif.created_at)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
