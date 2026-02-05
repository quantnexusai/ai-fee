'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { demoPayments } from '@/lib/demo-data'
import { formatCurrency, formatDate } from '@/lib/utils'
import { ArrowDownLeft, ArrowUpRight, Eye, EyeOff } from 'lucide-react'

type SubTab = 'received' | 'given'

export default function ReceivedGivenTab() {
  const { profile, isDemo } = useAuth()
  const [subTab, setSubTab] = useState<SubTab>('received')

  const payments = isDemo ? demoPayments : []
  const received = payments.filter(p => p.beneficiary_id === profile?.id)
  const given = payments.filter(p => p.payee_id === profile?.id)
  const active = subTab === 'received' ? received : given

  const totalReceived = received.reduce((sum, p) => sum + p.amount, 0)
  const totalGiven = given.reduce((sum, p) => sum + p.amount, 0)

  return (
    <div>
      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="card flex items-center gap-3">
          <ArrowDownLeft className="h-5 w-5 text-sage-500" />
          <div>
            <p className="font-display text-xl text-ink-900">{formatCurrency(totalReceived)}</p>
            <p className="label">total received</p>
          </div>
        </div>
        <div className="card flex items-center gap-3">
          <ArrowUpRight className="h-5 w-5 text-terracotta-500" />
          <div>
            <p className="font-display text-xl text-ink-900">{formatCurrency(totalGiven)}</p>
            <p className="label">total given</p>
          </div>
        </div>
      </div>

      {/* Sub-tab toggle */}
      <div className="flex gap-4 border-b border-paper-300 mb-6">
        <button
          onClick={() => setSubTab('received')}
          className={`tab ${subTab === 'received' ? 'tab-active' : ''}`}
        >
          received ({received.length})
        </button>
        <button
          onClick={() => setSubTab('given')}
          className={`tab ${subTab === 'given' ? 'tab-active' : ''}`}
        >
          given ({given.length})
        </button>
      </div>

      {/* Payments list */}
      {active.length === 0 ? (
        <div className="text-center py-12">
          <p className="font-body text-sm text-ink-300">
            No {subTab} payments yet.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {active.map((payment) => (
            <div key={payment.id} className="card flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-body text-sm font-medium text-ink-900">
                    {formatCurrency(payment.amount)}
                  </span>
                  <span className="text-xs text-ink-300 font-body">
                    ({payment.number_of_units} × {formatCurrency(payment.amount / payment.number_of_units)})
                  </span>
                  {payment.visibility_status === 'private' ? (
                    <EyeOff className="h-3 w-3 text-ink-300" />
                  ) : (
                    <Eye className="h-3 w-3 text-ink-300" />
                  )}
                </div>
                {payment.message && (
                  <p className="font-body text-sm text-ink-500 line-clamp-1">{payment.message}</p>
                )}
              </div>
              <span className="font-body text-xs text-ink-300 flex-shrink-0 ml-4">
                {formatDate(payment.created_at)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
