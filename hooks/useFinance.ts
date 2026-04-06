import { useMemo } from 'react'
import { useTransactionStore } from '@/store/transactionStore'
import {
  filterTransactions,
  sortTransactions,
  computeStats,
  computeMonthlyData,
  computeCategoryData,
  computeInsights,
  paginate,
} from '@/lib/utils'

// ============================================================
// useFilteredTransactions
// ============================================================

export function useFilteredTransactions() {
  const { transactions, filters, sort, currentPage, perPage } =
    useTransactionStore()

  return useMemo(() => {
    const filtered = filterTransactions(transactions, filters)
    const sorted = sortTransactions(filtered, sort)
    const { items, total, totalPages } = paginate(sorted, currentPage, perPage)
    return { items, total, totalPages, allFiltered: sorted }
  }, [transactions, filters, sort, currentPage, perPage])
}

// ============================================================
// useStats
// ============================================================

export function useStats() {
  const { transactions } = useTransactionStore()
  return useMemo(() => computeStats(transactions), [transactions])
}

// ============================================================
// useMonthlyData
// ============================================================

export function useMonthlyData() {
  const { transactions } = useTransactionStore()
  return useMemo(() => computeMonthlyData(transactions), [transactions])
}

// ============================================================
// useCategoryData
// ============================================================

export function useCategoryData() {
  const { transactions } = useTransactionStore()
  return useMemo(() => computeCategoryData(transactions), [transactions])
}

// ============================================================
// useInsights
// ============================================================

export function useInsights() {
  const { transactions } = useTransactionStore()
  return useMemo(() => computeInsights(transactions), [transactions])
}

// ============================================================
// useBudgetStatus
// ============================================================

export function useBudgetStatus() {
  const { transactions, budget } = useTransactionStore()

  return useMemo(() => {
    if (!budget || budget <= 0) return null

    const monthly = computeMonthlyData(transactions)
    if (monthly.length === 0) return null

    const current = monthly[monthly.length - 1]
    const spent = current.expense
    const percentage = Math.min(100, Math.round((spent / budget) * 100))
    const isOverBudget = spent > budget
    const overAmount = spent - budget

    return {
      budget,
      spent,
      remaining: Math.max(0, budget - spent),
      percentage,
      isOverBudget,
      overAmount,
      status:
        percentage >= 100
          ? ('danger' as const)
          : percentage >= 80
          ? ('warning' as const)
          : ('safe' as const),
    }
  }, [transactions, budget])
}
