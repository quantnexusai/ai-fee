'use client'

import { X, Info } from 'lucide-react'
import { useState } from 'react'

export default function DemoBanner() {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  return (
    <div className="bg-terracotta-50 border-b border-terracotta-200">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Info className="h-5 w-5 text-terracotta-500 flex-shrink-0" />
            <p className="text-sm font-body text-terracotta-800">
              <span className="font-semibold">Local Preview Mode:</span> You&apos;re viewing sample data.
              Connect your Supabase and Anthropic API keys for full functionality.
            </p>
          </div>
          <button
            onClick={() => setDismissed(true)}
            className="text-terracotta-400 hover:text-terracotta-600 transition-colors"
            aria-label="Dismiss banner"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
