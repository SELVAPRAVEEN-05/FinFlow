'use client'

import { useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Wallet, TrendingUp, TrendingDown,
  ArrowLeftRight, BarChart2, PieChart as PieIcon,
} from 'lucide-react'
import Link from 'next/link'
import { useTransactionStore } from '@/store/transactionStore'
import { useAuthStore } from '@/store/authStore'
import { useStats, useMonthlyData, useCategoryData } from '@/hooks/useFinance'
import { formatCurrency, formatDate } from '@/lib/utils'
import {
  StatCard, CategoryBadge, TypeBadge, AmountDisplay,
  SkeletonCard, EmptyState, SectionCard,
} from '@/components/ui'
import { TrendChart, CategoryPieChart } from '@/components/charts'

export function DashboardContent() {
  const { loadTransactions, isLoading, transactions } = useTransactionStore()
  const { role } = useAuthStore()
  const stats = useStats()
  const monthlyData = useMonthlyData()
  const categoryData = useCategoryData()

  useEffect(() => {
    loadTransactions()
  }, [loadTransactions])

  // Month-over-month change
  const prevMonth = monthlyData.length >= 2 ? monthlyData[monthlyData.length - 2] : null
  const curMonth = monthlyData.length >= 1 ? monthlyData[monthlyData.length - 1] : null

  const balanceChange = prevMonth && curMonth
    ? (curMonth.income - curMonth.expense) - (prevMonth.income - prevMonth.expense)
    : null

  // Recent 5 transactions
  const recent = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5)

  const recentHref = role === 'admin' ? '/admin/transactions' : '/users/transactions'

  return (
    <div className="p-6 space-y-6 max-w-[1400px]">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-semibold text-[var(--color-text)]">Overview</h1>
        <p className="text-sm text-[var(--color-text-2)] mt-0.5">
          Your financial summary across all transactions
        </p>
      </div>

      {/* Stat cards */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => <SkeletonCard key={i} />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            label="Total Balance"
            value={formatCurrency(stats.balance)}
            icon={<Wallet size={18} />}
            colorClass="bg-emerald-500"
            trend={balanceChange !== null ? (balanceChange >= 0 ? 'up' : 'down') : undefined}
            trendLabel={balanceChange !== null ? `${balanceChange >= 0 ? '+' : ''}${formatCurrency(Math.abs(balanceChange))} vs last month` : undefined}
            delay={0}
          />
          <StatCard
            label="Total Income"
            value={formatCurrency(stats.income)}
            icon={<TrendingUp size={18} />}
            colorClass="bg-blue-500"
            subValue={`${transactions.filter(t => t.type === 'income').length} income transactions`}
            delay={0.05}
          />
          <StatCard
            label="Total Expenses"
            value={formatCurrency(stats.expense)}
            icon={<TrendingDown size={18} />}
            colorClass="bg-red-500"
            subValue={`${transactions.filter(t => t.type === 'expense').length} expense transactions`}
            delay={0.1}
          />
        </div>
      )}

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
        >
          <SectionCard
            title="Monthly Trend"
            icon={<BarChart2 size={14} />}
            className="h-full"
          >
            {monthlyData.length === 0 ? (
              <EmptyState icon={<BarChart2 size={24} />} title="No data yet" subtitle="Add transactions to see your trend" />
            ) : (
              <TrendChart data={monthlyData} height={240} />
            )}
          </SectionCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.2 }}
        >
          <SectionCard title="By Category" icon={<PieIcon size={14} />} className="h-full">
            <CategoryPieChart data={categoryData} height={200} />
          </SectionCard>
        </motion.div>
      </div>

      {/* Recent transactions */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.25 }}
      >
        <SectionCard
          title="Recent Transactions"
          icon={<ArrowLeftRight size={14} />}
          noPadding
          action={
            <Link href={recentHref} className="text-xs text-emerald-500 hover:text-emerald-600 font-medium transition-colors">
              View all →
            </Link>
          }
        >
          {recent.length === 0 ? (
            <div className="p-5">
              <EmptyState
                icon={<ArrowLeftRight size={24} />}
                title="No transactions yet"
                subtitle="Add your first transaction to get started!"
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px]">
                <thead>
                  <tr className="border-b border-[var(--color-border)]">
                    {['Date', 'Description', 'Category', 'Type', 'Amount'].map((h, i) => (
                      <th
                        key={h}
                        className={`px-4 py-3 text-[11px] font-semibold uppercase tracking-wide text-[var(--color-text-3)] ${i === 4 ? 'text-right' : 'text-left'}`}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recent.map((tx, i) => (
                    <motion.tr
                      key={tx.id}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="border-b border-[var(--color-border)] last:border-0 hover:bg-[var(--color-surface-2)] transition-colors"
                    >
                      <td className="px-4 py-3 text-xs text-[var(--color-text-3)] font-mono whitespace-nowrap">
                        {formatDate(tx.date, 'dd MMM yyyy')}
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-[var(--color-text)] max-w-[180px] truncate">
                        {tx.description}
                      </td>
                      <td className="px-4 py-3">
                        <CategoryBadge category={tx.category} />
                      </td>
                      <td className="px-4 py-3">
                        <TypeBadge type={tx.type} />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <AmountDisplay amount={tx.amount} type={tx.type} />
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SectionCard>
      </motion.div>
    </div>
  )
}
