'use client'

import { motion } from 'framer-motion'
import {
  TrendingUp, TrendingDown, PiggyBank, BarChart2,
  PieChart as PieIcon, Wallet,
} from 'lucide-react'
import { useInsights, useMonthlyData, useCategoryData } from '@/hooks/useFinance'
import { InsightCard, EmptyState, SectionCard } from '@/components/ui'
import { MonthlyBarChart, CategoryBarChart } from '@/components/charts'
import { BudgetTracker } from '@/components/dashboard/BudgetTracker'

const INSIGHT_ICONS = {
  'Monthly Expense Change': <TrendingDown size={18} />,
  'Savings Rate': <PiggyBank size={18} />,
  'Highest Spending Category': <BarChart2 size={18} />,
  'Avg Monthly Income': <Wallet size={18} />,
}

export function InsightsContent() {
  const insights = useInsights()
  const monthlyData = useMonthlyData()
  const categoryData = useCategoryData()

  return (
    <div className="p-6 space-y-6 max-w-[1400px]">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-semibold text-[var(--color-text)]">Insights</h1>
        <p className="text-sm text-[var(--color-text-2)] mt-0.5">
          Smart analysis of your financial patterns and spending habits
        </p>
      </div>

      {/* Budget tracker */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <BudgetTracker />
      </motion.div>

      {/* Insight cards */}
      {insights.length === 0 ? (
        <EmptyState
          icon={<TrendingUp size={28} />}
          title="No insights yet"
          subtitle="Add more transactions to unlock smart financial insights"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {insights.map((insight, i) => (
            <InsightCard
              key={insight.title}
              title={insight.title}
              value={insight.value}
              subValue={insight.subValue}
              message={insight.message}
              severity={insight.severity}
              icon={INSIGHT_ICONS[insight.title as keyof typeof INSIGHT_ICONS] || <TrendingUp size={18} />}
              delay={i * 0.07}
            />
          ))}
        </div>
      )}

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.25 }}
        >
          <SectionCard title="Income vs Expense by Month" icon={<BarChart2 size={14} />}>
            {monthlyData.length === 0 ? (
              <EmptyState icon={<BarChart2 size={24} />} title="No data yet" />
            ) : (
              <MonthlyBarChart data={monthlyData} height={260} />
            )}
          </SectionCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.3 }}
        >
          <SectionCard title="Spending Breakdown" icon={<PieIcon size={14} />}>
            {categoryData.length === 0 ? (
              <EmptyState icon={<PieIcon size={24} />} title="No expense data yet" />
            ) : (
              <div className="space-y-5">
                <div className="space-y-3">
                  {[...categoryData]
                    .sort((a, b) => b.amount - a.amount)
                    .slice(0, 6)
                    .map((category) => (
                      <div key={category.category} className="space-y-2">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2 text-sm font-medium text-[var(--color-text)]">
                            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: category.color }} />
                            {category.category}
                          </div>
                          <span className="text-sm font-semibold text-[var(--color-text)]">₹{category.amount.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-[var(--color-surface-2)] overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${category.percentage}%`, background: category.color }} />
                        </div>
                      </div>
                    ))}
                </div>
                <div className="h-[320px]">
                  <CategoryBarChart data={categoryData} />
                </div>
              </div>
            )}
          </SectionCard>
        </motion.div>
      </div>
    </div>
  )
}
