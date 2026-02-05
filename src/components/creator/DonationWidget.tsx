'use client'

import { useState } from 'react'
import { Coffee, Loader2, CheckCircle } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import type { Profile } from '@/lib/types'

interface DonationWidgetProps {
  creator: Profile
  isDemo: boolean
}

export default function DonationWidget({ creator, isDemo }: DonationWidgetProps) {
  const [units, setUnits] = useState(1)
  const [customUnits, setCustomUnits] = useState('')
  const [message, setMessage] = useState('')
  const [isPublic, setIsPublic] = useState(true)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const basePrice = creator.min_donation_price || 3
  const displayUnits = customUnits ? parseInt(customUnits) || 1 : units
  const total = basePrice * displayUnits

  const handleDonate = async () => {
    setLoading(true)
    // In demo mode, simulate success
    await new Promise(resolve => setTimeout(resolve, 1200))
    setSuccess(true)
    setLoading(false)
    setTimeout(() => {
      setSuccess(false)
      setUnits(1)
      setCustomUnits('')
      setMessage('')
    }, 3000)
  }

  if (success) {
    return (
      <div className="card p-8 text-center">
        <CheckCircle className="h-10 w-10 text-sage-500 mx-auto mb-3" />
        <h3 className="font-display text-xl text-ink-900 mb-2">Thank you!</h3>
        <p className="font-body text-sm text-ink-400">
          {creator.thank_you_message || 'Your support means the world.'}
        </p>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="flex items-center gap-2 mb-5">
        <Coffee className="h-5 w-5 text-terracotta-500" />
        <h3 className="font-display text-lg text-ink-900">
          Buy {creator.first_name} a coffee
        </h3>
      </div>

      {/* Unit selector */}
      <div className="flex items-center gap-2 mb-4">
        {[1, 3, 5].map((n) => (
          <button
            key={n}
            onClick={() => { setUnits(n); setCustomUnits('') }}
            className={`flex-1 py-2 text-sm font-body border transition-all duration-300 ${
              units === n && !customUnits
                ? 'border-terracotta-500 bg-terracotta-50 text-terracotta-700'
                : 'border-paper-400 text-ink-500 hover:border-ink-300'
            }`}
          >
            {n}x
          </button>
        ))}
        <input
          type="number"
          min="1"
          placeholder="custom"
          value={customUnits}
          onChange={(e) => setCustomUnits(e.target.value)}
          className="flex-1 input py-2 text-sm text-center"
        />
      </div>

      {/* Total */}
      <p className="text-sm text-ink-400 font-body mb-4">
        {formatCurrency(basePrice)} × {displayUnits} = <span className="font-semibold text-ink-900">{formatCurrency(total)}</span>
      </p>

      {/* Message */}
      <textarea
        placeholder="Say something nice... (optional)"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="textarea text-sm mb-3"
        rows={3}
      />

      {/* Visibility */}
      <label className="flex items-center gap-2 mb-5 cursor-pointer">
        <input
          type="checkbox"
          checked={isPublic}
          onChange={(e) => setIsPublic(e.target.checked)}
          className="accent-terracotta-500"
        />
        <span className="text-xs font-body text-ink-400">Show my support publicly</span>
      </label>

      {/* Submit */}
      <button
        onClick={handleDonate}
        disabled={loading}
        className="w-full btn-sage"
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          `support ${formatCurrency(total)}`
        )}
      </button>

      {isDemo && (
        <p className="text-xs text-ink-300 font-body mt-3 text-center">
          Demo mode — no actual payment will be processed.
        </p>
      )}
    </div>
  )
}
