// ============================================================
// CORE TYPES
// ============================================================

export type TransactionType = 'income' | 'expense'

export type Category =
  | 'Salary'
  | 'Freelance'
  | 'Food'
  | 'Travel'
  | 'Shopping'
  | 'Health'
  | 'Bills'
  | 'Entertainment'
  | 'Other'

export type Role = 'admin' | 'user'

export interface Transaction {
  id: string
  date: string          // ISO date string: 'YYYY-MM-DD'
  description: string
  category: Category
  type: TransactionType
  amount: number
}

export interface User {
  email: string
  name: string
  role: Role
  avatar?: string
}

// ============================================================
// FILTER & SORT TYPES
// ============================================================

export type SortField = 'date' | 'amount' | 'category' | 'description'
export type SortDirection = 'asc' | 'desc'

export interface TransactionFilters {
  search: string
  type: TransactionType | ''
  category: Category | ''
  dateFrom: string
  dateTo: string
  amountMin: string
  amountMax: string
}

export interface SortConfig {
  field: SortField
  direction: SortDirection
}

// ============================================================
// STORE TYPES
// ============================================================

export interface AuthState {
  isAuthenticated: boolean
  user: User | null
  role: Role
}

export interface TransactionState {
  transactions: Transaction[]
  filters: TransactionFilters
  sort: SortConfig
  currentPage: number
  perPage: number
  isLoading: boolean
}

export interface UIState {
  sidebarCollapsed: boolean
  darkMode: boolean
  activeView: string
}

// ============================================================
// CHART / INSIGHT TYPES
// ============================================================

export interface MonthlyData {
  month: string
  income: number
  expense: number
  balance: number
}

export interface CategoryData {
  category: Category
  amount: number
  percentage: number
  color: string
}

export interface InsightData {
  title: string
  value: string
  subValue?: string
  trend?: 'up' | 'down' | 'neutral'
  trendPercent?: number
  message: string
  severity: 'success' | 'warning' | 'danger' | 'info'
}

// ============================================================
// FORM TYPES
// ============================================================

export interface TransactionFormData {
  description: string
  amount: string
  category: Category
  type: TransactionType
  date: string
}

export interface TransactionFormErrors {
  description?: string
  amount?: string
  category?: string
  type?: string
  date?: string
}

export interface BudgetConfig {
  monthlyLimit: number
  categories: Partial<Record<Category, number>>
}
