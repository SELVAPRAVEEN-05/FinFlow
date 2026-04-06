'use client'

import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'

// ============================================================
// STAT CARD
// ============================================================

interface StatCardProps {
  label: string
  value: string
  subValue?: string
  trend?: 'up' | 'down' | 'neutral'
  trendLabel?: string
  icon: React.ReactNode
  colorClass?: string
  delay?: number
}

export function StatCard({
  label, value, subValue, trend, trendLabel, icon, colorClass = 'bg-emerald-500', delay = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: 'easeOut' }}
      whileHover={{ y: -2, transition: { duration: 0.15 } }}
      className="card p-5 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className={cn('absolute -right-4 -top-4 w-20 h-20 rounded-full opacity-[0.08]', colorClass)} />

      <div className="flex items-start justify-between mb-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-3)]">
          {label}
        </p>
        <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center text-white flex-shrink-0', colorClass)}>
          {icon}
        </div>
      </div>

      <p className="text-2xl font-semibold font-mono text-[var(--color-text)] mb-2 tracking-tight">
        {value}
      </p>

      {trend && trendLabel && (
        <div className={cn(
          'flex items-center gap-1 text-xs font-medium',
          trend === 'up' ? 'text-emerald-500' : trend === 'down' ? 'text-red-500' : 'text-[var(--color-text-3)]'
        )}>
          {trend === 'up' ? <TrendingUp size={13} /> : trend === 'down' ? <TrendingDown size={13} /> : <Minus size={13} />}
          <span>{trendLabel}</span>
        </div>
      )}

      {subValue && !trendLabel && (
        <p className="text-xs text-[var(--color-text-3)]">{subValue}</p>
      )}
    </motion.div>
  )
}

// ============================================================
// CATEGORY BADGE
// ============================================================

interface CategoryBadgeProps {
  category: string
  size?: 'sm' | 'md'
}

import { CATEGORY_COLORS, CATEGORY_BG, CATEGORY_TEXT } from '@/lib/constants'
import { Category } from '@/types'

export function CategoryBadge({ category, size = 'md' }: CategoryBadgeProps) {
  const bg = CATEGORY_BG[category as Category] || '#F3F4F6'
  const text = CATEGORY_TEXT[category as Category] || '#374151'

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-medium rounded-full',
        size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
      )}
      style={{ background: bg, color: text }}
    >
      {category}
    </span>
  )
}

// ============================================================
// TYPE BADGE
// ============================================================

export function TypeBadge({ type }: { type: 'income' | 'expense' }) {
  return (
    <span className={cn(
      'inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold',
      type === 'income'
        ? 'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
        : 'bg-red-100 dark:bg-red-500/15 text-red-700 dark:text-red-400'
    )}>
      {type}
    </span>
  )
}

// ============================================================
// SPINNER
// ============================================================

export function Spinner({ size = 20, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      className={cn('animate-spin text-emerald-500', className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  )
}

// ============================================================
// SKELETON
// ============================================================

export function SkeletonCard() {
  return (
    <div className="card p-5 space-y-3">
      <div className="skeleton h-3 w-24 rounded" />
      <div className="skeleton h-7 w-32 rounded" />
      <div className="skeleton h-3 w-20 rounded" />
    </div>
  )
}

export function SkeletonRow() {
  return (
    <tr className="border-b border-[var(--color-border)]">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <td key={i} className="px-4 py-3">
          <div className="skeleton h-3 rounded" style={{ width: `${60 + i * 10}%` }} />
        </td>
      ))}
    </tr>
  )
}

// ============================================================
// EMPTY STATE
// ============================================================

interface EmptyStateProps {
  icon: React.ReactNode
  title: string
  subtitle?: string
  action?: React.ReactNode
}

export function EmptyState({ icon, title, subtitle, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-14 h-14 rounded-2xl bg-[var(--color-surface-2)] flex items-center justify-center text-[var(--color-text-3)] mb-4">
        {icon}
      </div>
      <h3 className="text-[15px] font-semibold text-[var(--color-text-2)] mb-1.5">{title}</h3>
      {subtitle && <p className="text-[13px] text-[var(--color-text-3)] max-w-xs">{subtitle}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

// ============================================================
// CARD WRAPPER
// ============================================================

interface SectionCardProps {
  title?: string
  icon?: React.ReactNode
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
  noPadding?: boolean
}

export function SectionCard({ title, icon, action, children, className, noPadding }: SectionCardProps) {
  return (
    <div className={cn('card', className)}>
      {(title || action) && (
        <div className={cn(
          'flex items-center justify-between',
          noPadding ? 'px-5 py-4 border-b border-[var(--color-border)]' : 'px-5 pt-5 mb-4'
        )}>
          {title && (
            <div className="flex items-center gap-2">
              {icon && <span className="text-[var(--color-text-3)]">{icon}</span>}
              <h2 className="text-[13px] font-semibold uppercase tracking-wide text-[var(--color-text-3)]">
                {title}
              </h2>
            </div>
          )}
          {action}
        </div>
      )}
      <div className={cn(!noPadding && !title && 'p-5', noPadding ? '' : title ? 'px-5 pb-5' : '')}>
        {children}
      </div>
    </div>
  )
}

// ============================================================
// AMOUNT DISPLAY
// ============================================================

export function AmountDisplay({ amount, type }: { amount: number; type: 'income' | 'expense' }) {
  return (
    <span className={cn(
      'font-mono font-semibold text-sm',
      type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'
    )}>
      {type === 'income' ? '+' : '-'}₹{amount.toLocaleString('en-IN')}
    </span>
  )
}

// ============================================================
// INSIGHT CARD
// ============================================================

interface InsightCardProps {
  title: string
  value: string
  subValue?: string
  message: string
  severity: 'success' | 'warning' | 'danger' | 'info'
  icon: React.ReactNode
  delay?: number
}

const SEVERITY_STYLES = {
  success: {
    icon: 'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
    msg: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-500/20',
  },
  warning: {
    icon: 'bg-amber-100 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400',
    msg: 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-100 dark:border-amber-500/20',
  },
  danger: {
    icon: 'bg-red-100 dark:bg-red-500/15 text-red-600 dark:text-red-400',
    msg: 'bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-400 border border-red-100 dark:border-red-500/20',
  },
  info: {
    icon: 'bg-blue-100 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400',
    msg: 'bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-100 dark:border-blue-500/20',
  },
}

export function InsightCard({ title, value, subValue, message, severity, icon, delay = 0 }: InsightCardProps) {
  const styles = SEVERITY_STYLES[severity]
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: 'easeOut' }}
      className="card p-5"
    >
      <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center mb-3', styles.icon)}>
        {icon}
      </div>
      <p className="text-2xl font-semibold font-mono text-[var(--color-text)] mb-0.5">{value}</p>
      <p className="text-xs text-[var(--color-text-3)] mb-1">{title}</p>
      {subValue && <p className="text-xs font-medium text-[var(--color-text-2)] mb-3">{subValue}</p>}
      <div className={cn('text-xs rounded-lg px-3 py-2 leading-relaxed', styles.msg)}>
        {message}
      </div>
    </motion.div>
  )
}
