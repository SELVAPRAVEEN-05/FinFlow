import { Category, TransactionType } from '@/types'

// ============================================================
// CATEGORY CONFIG
// ============================================================

export const CATEGORIES_BY_TYPE: Record<TransactionType, Category[]> = {
  income: ['Salary', 'Freelance', 'Other'],
  expense: ['Food', 'Travel', 'Shopping', 'Health', 'Bills', 'Entertainment', 'Other'],
}

export const ALL_CATEGORIES: Category[] = [
  'Salary', 'Freelance', 'Food', 'Travel',
  'Shopping', 'Health', 'Bills', 'Entertainment', 'Other',
]

export const CATEGORY_COLORS: Record<Category, string> = {
  Salary: '#10B981',
  Freelance: '#06B6D4',
  Food: '#F59E0B',
  Travel: '#3B82F6',
  Shopping: '#8B5CF6',
  Health: '#EC4899',
  Bills: '#EF4444',
  Entertainment: '#F97316',
  Other: '#6B7280',
}

export const CATEGORY_BG: Record<Category, string> = {
  Salary: '#D1FAE5',
  Freelance: '#CFFAFE',
  Food: '#FEF3C7',
  Travel: '#DBEAFE',
  Shopping: '#EDE9FE',
  Health: '#FCE7F3',
  Bills: '#FEE2E2',
  Entertainment: '#FFEDD5',
  Other: '#F3F4F6',
}

export const CATEGORY_TEXT: Record<Category, string> = {
  Salary: '#065F46',
  Freelance: '#0E7490',
  Food: '#92400E',
  Travel: '#1E40AF',
  Shopping: '#5B21B6',
  Health: '#9D174D',
  Bills: '#991B1B',
  Entertainment: '#9A3412',
  Other: '#374151',
}

// ============================================================
// COLORS
// ============================================================

export const COLORS = {
  primary: '#10B981',
  primaryLight: '#D1FAE5',
  primaryDark: '#059669',
  white: '#FFFFFF',
  lightGray: '#F9FAFB',
  gray: '#F3F4F6',
  borderGray: '#E5E7EB',
  darkGray: '#6B7280',
  text: '#111827',
  textSecondary: '#6B7280',
  danger: '#EF4444',
  dangerLight: '#FEE2E2',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  info: '#3B82F6',
  infoLight: '#DBEAFE',
}

// ============================================================
// PAGINATION
// ============================================================

export const DEFAULT_PAGE_SIZE = 8
export const PAGE_SIZE_OPTIONS = [5, 8, 10, 20, 50]

// ============================================================
// MOCK API DELAYS
// ============================================================

export const API_DELAY_SHORT = 400
export const API_DELAY_MEDIUM = 800

// ============================================================
// LOCAL STORAGE KEYS
// ============================================================

export const LS_KEYS = {
  AUTH: 'finflow_auth',
  TRANSACTIONS: 'finflow_transactions',
  DARK_MODE: 'finflow_dark',
  SIDEBAR: 'finflow_sidebar',
  BUDGET: 'finflow_budget',
}

// ============================================================
// NAVIGATION
// ============================================================

export const ADMIN_NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: 'LayoutDashboard' },
  { label: 'Transactions', href: '/admin/transactions', icon: 'ArrowLeftRight' },
  { label: 'Insights', href: '/admin/insights', icon: 'TrendingUp' },
]

export const USER_NAV_ITEMS = [
  { label: 'Dashboard', href: '/users/dashboard', icon: 'LayoutDashboard' },
  { label: 'Transactions', href: '/users/transactions', icon: 'ArrowLeftRight' },
  { label: 'Insights', href: '/users/insights', icon: 'TrendingUp' },
]
