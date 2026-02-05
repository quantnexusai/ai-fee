import { Heart } from 'lucide-react'
import { formatCurrency, formatRelativeTime } from '@/lib/utils'
import type { Payment } from '@/lib/types'

interface SupporterWallProps {
  payments: Payment[]
}

export default function SupporterWall({ payments }: SupporterWallProps) {
  const publicPayments = payments.filter(p => p.visibility_status === 'public')

  if (publicPayments.length === 0) {
    return (
      <div className="card text-center py-8">
        <Heart className="h-6 w-6 text-paper-400 mx-auto mb-2" />
        <p className="font-body text-sm text-ink-300">No public supporters yet.</p>
        <p className="font-body text-xs text-ink-300 mt-1">Be the first!</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h3 className="font-display text-base text-ink-900 mb-4">Recent supporters</h3>
      <div className="space-y-4">
        {publicPayments.slice(0, 5).map((payment) => (
          <div key={payment.id} className="flex items-start gap-3">
            <div className="avatar avatar-sm flex-shrink-0 text-xs">
              <Heart className="h-3 w-3 text-terracotta-400" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-body text-sm font-medium text-ink-700 truncate">
                  Supporter
                </span>
                <span className="font-body text-xs text-terracotta-600 font-medium flex-shrink-0">
                  {formatCurrency(payment.amount)}
                </span>
              </div>
              {payment.message && (
                <p className="font-body text-xs text-ink-400 mt-0.5 line-clamp-2">
                  {payment.message}
                </p>
              )}
              <p className="font-body text-xs text-ink-300 mt-0.5">
                {formatRelativeTime(payment.created_at)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
