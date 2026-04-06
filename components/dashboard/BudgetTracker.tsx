'use client'

import { useState } from 'react'
import { AlertTriangle, CheckCircle, Target } from 'lucide-react'
import toast from 'react-hot-toast'
import { useTransactionStore } from '@/store/transactionStore'
import { useBudgetStatus } from '@/hooks/useFinance'
import { formatCurrency, cn } from '@/lib/utils'

export function BudgetTracker() {
  const { budget, setBudget } = useTransactionStore()
  const budgetStatus = useBudgetStatus()
  const [inputVal, setInputVal] = useState(budget > 0 ? budget.toString() : '')

  const handleSave = () => {
    const val = parseFloat(inputVal)
    if (!val || val <= 0) { toast.error('Enter a valid budget amount'); return }
    setBudget(val)
    toast.success('Monthly budget saved!')
  }

  const barColor = !budgetStatus ? 'bg-emerald-500'
    : budgetStatus.status === 'danger' ? 'bg-red-500'
    : budgetStatus.status === 'warning' ? 'bg-amber-500'
    : 'bg-emerald-500'

  return (
    <div className="card p-5">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-500/15 flex items-center justify-center">
          <Target size={18} className="text-emerald-600 dark:text-emerald-400" />
        </div>
        <div>
          <h2 className="text-[15px] font-semibold text-[var(--color-text)]">Monthly Budget</h2>
          <p className="text-xs text-[var(--color-text-3)]">Set and track your monthly spending limit</p>
        </div>
      </div>

      {/* Input row */}
      <div className="flex gap-2 mb-4">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-3)] text-sm font-medium">₹</span>
          <input
            type="number"
            placeholder="Enter budget..."
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            className="input pl-7 text-sm"
          />
        </div>
        <button onClick={handleSave} className="btn-primary text-sm whitespace-nowrap">
          Set Budget
        </button>
      </div>

      {/* Budget progress */}
      {budgetStatus && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[var(--color-text-2)] font-medium">
              Spent: <span className="font-semibold text-[var(--color-text)]">{formatCurrency(budgetStatus.spent)}</span>
            </span>
            <span className="text-[var(--color-text-2)] font-medium">
              Budget: <span className="font-semibold text-[var(--color-text)]">{formatCurrency(budgetStatus.budget)}</span>
            </span>
          </div>

          {/* Progress bar */}
          <div className="h-2.5 bg-[var(--color-surface-2)] rounded-full overflow-hidden">
            <div
              className={cn('h-full rounded-full transition-all duration-700', barColor)}
              style={{ width: `${Math.min(100, budgetStatus.percentage)}%` }}
            />
          </div>

          <div className="flex items-center justify-between">
            <span className={cn(
              'text-xs font-medium',
              budgetStatus.status === 'danger' ? 'text-red-500' :
              budgetStatus.status === 'warning' ? 'text-amber-500' : 'text-emerald-500'
            )}>
              {budgetStatus.percentage}% used
            </span>
            {!budgetStatus.isOverBudget && (
              <span className="text-xs text-[var(--color-text-3)]">
                {formatCurrency(budgetStatus.remaining)} remaining
              </span>
            )}
          </div>

          {/* Warning banner */}
          {budgetStatus.isOverBudget && (
            <div className="flex items-start gap-2.5 p-3 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl">
              <AlertTriangle size={15} className="text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-red-700 dark:text-red-400 leading-relaxed">
                <strong>Budget exceeded!</strong> You are over budget by{' '}
                <strong>{formatCurrency(budgetStatus.overAmount)}</strong> this month.
                Review your expenses to get back on track.
              </p>
            </div>
          )}

          {budgetStatus.status === 'warning' && !budgetStatus.isOverBudget && (
            <div className="flex items-start gap-2.5 p-3 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 rounded-xl">
              <AlertTriangle size={15} className="text-amber-500 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
                You have used <strong>{budgetStatus.percentage}%</strong> of your budget.
                Slow down spending to stay within limit.
              </p>
            </div>
          )}

          {budgetStatus.status === 'safe' && (
            <div className="flex items-start gap-2.5 p-3 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 rounded-xl">
              <CheckCircle size={15} className="text-emerald-500 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-emerald-700 dark:text-emerald-400 leading-relaxed">
                You&apos;re within budget with <strong>{formatCurrency(budgetStatus.remaining)}</strong> to spare. Keep it up!
              </p>
            </div>
          )}
        </div>
      )}

      {!budgetStatus && (
        <p className="text-xs text-[var(--color-text-3)] text-center py-2">
          Set a budget to start tracking your spending
        </p>
      )}
    </div>
  )
}
