import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, parseISO } from 'date-fns'
import {
  Transaction,
  TransactionFilters,
  SortConfig,
  MonthlyData,
  CategoryData,
  InsightData,
} from '@/types'
import { CATEGORY_COLORS } from '@/lib/constants'

// ============================================================
// CLASSNAME UTILITY
// ============================================================

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ============================================================
// CURRENCY FORMATTING
// ============================================================

export function formatCurrency(
  amount: number,
  compact = false,
  currency = '₹'
): string {
  if (compact) {
    if (amount >= 100000) return `${currency}${(amount / 100000).toFixed(1)}L`
    if (amount >= 1000) return `${currency}${(amount / 1000).toFixed(1)}K`
  }
  return `${currency}${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`
}

// ============================================================
// DATE FORMATTING
// ============================================================

export function formatDate(dateStr: string, fmt = 'dd MMM yyyy'): string {
  try {
    return format(parseISO(dateStr), fmt)
  } catch {
    return dateStr
  }
}

export function formatMonthYear(dateStr: string): string {
  try {
    return format(parseISO(dateStr + '-01'), 'MMM yyyy')
  } catch {
    return dateStr
  }
}

export function formatShortMonth(dateStr: string): string {
  try {
    return format(parseISO(dateStr + '-01'), 'MMM')
  } catch {
    return dateStr
  }
}

export function getTodayISO(): string {
  return new Date().toISOString().split('T')[0]
}

// ============================================================
// ID GENERATION
// ============================================================

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

// ============================================================
// TRANSACTION FILTERING & SORTING
// ============================================================

export function filterTransactions(
  transactions: Transaction[],
  filters: TransactionFilters
): Transaction[] {
  return transactions.filter((t) => {
    const searchLower = filters.search.toLowerCase()
    if (
      filters.search &&
      !t.description.toLowerCase().includes(searchLower) &&
      !t.category.toLowerCase().includes(searchLower) &&
      !t.amount.toString().includes(searchLower)
    ) {
      return false
    }
    if (filters.type && t.type !== filters.type) return false
    if (filters.category && t.category !== filters.category) return false
    if (filters.dateFrom && t.date < filters.dateFrom) return false
    if (filters.dateTo && t.date > filters.dateTo) return false
    if (filters.amountMin && t.amount < parseFloat(filters.amountMin)) return false
    if (filters.amountMax && t.amount > parseFloat(filters.amountMax)) return false
    return true
  })
}

export function sortTransactions(
  transactions: Transaction[],
  sort: SortConfig
): Transaction[] {
  return [...transactions].sort((a, b) => {
    let comparison = 0
    switch (sort.field) {
      case 'date':
        comparison = a.date.localeCompare(b.date)
        break
      case 'amount':
        comparison = a.amount - b.amount
        break
      case 'category':
        comparison = a.category.localeCompare(b.category)
        break
      case 'description':
        comparison = a.description.localeCompare(b.description)
        break
    }
    return sort.direction === 'asc' ? comparison : -comparison
  })
}

// ============================================================
// STATS COMPUTATION
// ============================================================

export function computeStats(transactions: Transaction[]) {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)
  const expense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)
  const balance = income - expense
  return { income, expense, balance }
}

export function computeMonthlyData(transactions: Transaction[]): MonthlyData[] {
  const monthMap: Record<string, { income: number; expense: number }> = {}

  transactions.forEach((t) => {
    const month = t.date.slice(0, 7) // 'YYYY-MM'
    if (!monthMap[month]) monthMap[month] = { income: 0, expense: 0 }
    if (t.type === 'income') monthMap[month].income += t.amount
    else monthMap[month].expense += t.amount
  })

  return Object.entries(monthMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, data]) => ({
      month,
      income: data.income,
      expense: data.expense,
      balance: data.income - data.expense,
    }))
}

export function computeCategoryData(transactions: Transaction[]): CategoryData[] {
  const catMap: Record<string, number> = {}
  const expenseTransactions = transactions.filter((t) => t.type === 'expense')
  const total = expenseTransactions.reduce((sum, t) => sum + t.amount, 0)

  expenseTransactions.forEach((t) => {
    catMap[t.category] = (catMap[t.category] || 0) + t.amount
  })

  return Object.entries(catMap)
    .sort(([, a], [, b]) => b - a)
    .map(([category, amount]) => ({
      category: category as CategoryData['category'],
      amount,
      percentage: total > 0 ? Math.round((amount / total) * 100) : 0,
      color: CATEGORY_COLORS[category as keyof typeof CATEGORY_COLORS] || '#6B7280',
    }))
}

export function computeInsights(transactions: Transaction[]): InsightData[] {
  const monthly = computeMonthlyData(transactions)
  const insights: InsightData[] = []

  if (monthly.length === 0) return insights

  const current = monthly[monthly.length - 1]
  const previous = monthly.length >= 2 ? monthly[monthly.length - 2] : null

  // Expense trend
  if (previous) {
    const changePercent =
      previous.expense > 0
        ? Math.round(((current.expense - previous.expense) / previous.expense) * 100)
        : 0
    insights.push({
      title: 'Monthly Expense Change',
      value: `${changePercent > 0 ? '+' : ''}${changePercent}%`,
      subValue: `vs ${formatMonthYear(previous.month)}`,
      trend: changePercent > 0 ? 'up' : changePercent < 0 ? 'down' : 'neutral',
      trendPercent: Math.abs(changePercent),
      message:
        changePercent > 30
          ? `You spent ${changePercent}% more than last month. Immediate action recommended.`
          : changePercent > 10
          ? `Slightly higher spending this month (+${changePercent}%). Monitor closely.`
          : changePercent > 0
          ? `Marginally higher expenses (+${changePercent}%). You're in control.`
          : changePercent === 0
          ? 'Expenses unchanged from last month.'
          : `Great job! You reduced expenses by ${Math.abs(changePercent)}%.`,
      severity:
        changePercent > 30
          ? 'danger'
          : changePercent > 10
          ? 'warning'
          : 'success',
    })
  }

  // Savings rate
  const savingsRate =
    current.income > 0
      ? Math.round(((current.income - current.expense) / current.income) * 100)
      : 0
  insights.push({
    title: 'Savings Rate',
    value: `${savingsRate}%`,
    subValue: 'of income saved',
    trend: savingsRate > 20 ? 'up' : 'down',
    message:
      savingsRate >= 30
        ? 'Excellent! You\'re saving 30%+ of your income. Keep it up!'
        : savingsRate >= 20
        ? 'Good savings rate. Consider investing the surplus.'
        : savingsRate >= 10
        ? 'Low savings. Try reducing Food or Entertainment expenses.'
        : savingsRate > 0
        ? 'Very low savings rate. Review your budget urgently.'
        : 'Spending exceeds income! Immediate budget review needed.',
    severity:
      savingsRate >= 30
        ? 'success'
        : savingsRate >= 20
        ? 'info'
        : savingsRate >= 10
        ? 'warning'
        : 'danger',
  })

  // Top category
  const catData = computeCategoryData(transactions)
  if (catData.length > 0) {
    const top = catData[0]
    insights.push({
      title: 'Highest Spending Category',
      value: top.category,
      subValue: `${formatCurrency(top.amount)} (${top.percentage}% of expenses)`,
      message: `Try reducing ${top.category} expenses to improve your savings rate.`,
      severity: 'warning',
    })
  }

  // Income stability
  const avgIncome =
    monthly.reduce((sum, m) => sum + m.income, 0) / monthly.length
  insights.push({
    title: 'Avg Monthly Income',
    value: formatCurrency(avgIncome, true),
    subValue: `over ${monthly.length} month${monthly.length > 1 ? 's' : ''}`,
    message:
      avgIncome > 0
        ? `Your average monthly income is ${formatCurrency(avgIncome)}.`
        : 'No income data recorded yet.',
    severity: 'info',
  })

  return insights
}

// ============================================================
// EXPORT UTILITIES
// ============================================================

export function exportToCSV(transactions: Transaction[], filename = 'transactions'): void {
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount']
  const rows = transactions.map((t) => [
    t.date,
    `"${t.description.replace(/"/g, '""')}"`,
    t.category,
    t.type,
    t.amount.toString(),
  ])
  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
  downloadFile(csv, `${filename}.csv`, 'text/csv')
}

export function exportToJSON(transactions: Transaction[], filename = 'transactions'): void {
  const json = JSON.stringify(transactions, null, 2)
  downloadFile(json, `${filename}.json`, 'application/json')
}

function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

// ============================================================
// MISC
// ============================================================

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function paginate<T>(
  items: T[],
  page: number,
  perPage: number
): { items: T[]; total: number; totalPages: number } {
  const total = items.length
  const totalPages = Math.ceil(total / perPage)
  const start = (page - 1) * perPage
  return {
    items: items.slice(start, start + perPage),
    total,
    totalPages,
  }
}

export function getPercentageChange(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0
  return Math.round(((current - previous) / previous) * 100)
}
