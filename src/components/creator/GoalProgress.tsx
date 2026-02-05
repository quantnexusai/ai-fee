import { CheckCircle, Target } from 'lucide-react'
import { formatCurrency, calculateGoalPercentage } from '@/lib/utils'
import type { Goal } from '@/lib/types'

interface GoalProgressProps {
  goal: Goal
}

export default function GoalProgress({ goal }: GoalProgressProps) {
  const percentage = calculateGoalPercentage(goal.current_progress_amount, goal.target_amount)

  return (
    <div className="card">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          {goal.is_completed ? (
            <CheckCircle className="h-4 w-4 text-sage-500" />
          ) : (
            <Target className="h-4 w-4 text-terracotta-500" />
          )}
          <h4 className="font-display text-base text-ink-900">{goal.title}</h4>
        </div>
        {goal.is_completed && (
          <span className="badge-sage">completed</span>
        )}
      </div>

      {goal.description && (
        <p className="font-body text-xs text-ink-400 mb-3 leading-relaxed">{goal.description}</p>
      )}

      {/* Progress bar */}
      <div className="progress-bar mb-2">
        <div className="progress-bar-fill" style={{ width: `${percentage}%` }} />
      </div>

      <div className="flex items-center justify-between">
        <span className="font-body text-xs text-ink-500">
          {formatCurrency(goal.current_progress_amount)} of {formatCurrency(goal.target_amount)}
        </span>
        <span className="font-body text-xs font-medium text-ink-700">{percentage}%</span>
      </div>
    </div>
  )
}
