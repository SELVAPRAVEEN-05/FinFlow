'use client'

import { useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useTransactionStore } from '@/store/transactionStore'
import { ALL_CATEGORIES } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { TransactionFilters } from '@/types'

export function FiltersBar() {
  const { filters, setFilter, setFilters, resetFilters } = useTransactionStore()
  const [showAdvanced, setShowAdvanced] = useState(false)

  const hasActiveFilters = Object.values(filters).some((v) => v !== '')

  return (
    <div>
      {/* Main Filters Row */}
      <div className="flex flex-wrap items-center gap-2.5 mb-3">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-3)]" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={filters.search}
            onChange={(e) => setFilter('search', e.target.value)}
            className="input pl-8 py-2 text-sm"
          />
          {filters.search && (
            <button
              onClick={() => setFilter('search', '')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--color-text-3)] hover:text-[var(--color-text)]"
            >
              <X size={13} />
            </button>
          )}
        </div>

        {/* Type filter */}
        <select
          value={filters.type}
          onChange={(e) => setFilter('type', e.target.value)}
          className="input py-2 text-sm w-auto pr-8"
        >
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {/* Category filter */}
        <select
          value={filters.category}
          onChange={(e) => setFilter('category', e.target.value)}
          className="input py-2 text-sm w-auto pr-8"
        >
          <option value="">All Categories</option>
          {ALL_CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        {/* Advanced toggle */}
        <button
          onClick={() => setShowAdvanced((p) => !p)}
          className={cn(
            'btn-secondary text-sm py-2 gap-1.5',
            showAdvanced && 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-300 dark:border-emerald-500/40 text-emerald-600 dark:text-emerald-400'
          )}
        >
          <SlidersHorizontal size={14} />
          Filters
          {hasActiveFilters && (
            <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
          )}
        </button>

        {/* Reset */}
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="text-xs text-[var(--color-text-3)] hover:text-red-500 flex items-center gap-1 transition-colors"
          >
            <X size={12} />
            Clear all
          </button>
        )}
      </div>

      {/* Advanced Filters */}
      {showAdvanced && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3 p-4 bg-[var(--color-surface-2)] rounded-xl border border-[var(--color-border)]">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-[var(--color-text-3)] mb-1.5">
              From Date
            </label>
            <input
              type="date"
              value={filters.dateFrom}
              onChange={(e) => setFilter('dateFrom', e.target.value)}
              className="input py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-[var(--color-text-3)] mb-1.5">
              To Date
            </label>
            <input
              type="date"
              value={filters.dateTo}
              onChange={(e) => setFilter('dateTo', e.target.value)}
              className="input py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-[var(--color-text-3)] mb-1.5">
              Min Amount (₹)
            </label>
            <input
              type="number"
              placeholder="0"
              value={filters.amountMin}
              onChange={(e) => setFilter('amountMin', e.target.value)}
              className="input py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wide text-[var(--color-text-3)] mb-1.5">
              Max Amount (₹)
            </label>
            <input
              type="number"
              placeholder="999999"
              value={filters.amountMax}
              onChange={(e) => setFilter('amountMax', e.target.value)}
              className="input py-2 text-sm"
            />
          </div>
        </div>
      )}
    </div>
  )
}
