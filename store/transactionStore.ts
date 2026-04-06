import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  Transaction,
  TransactionFilters,
  SortConfig,
  TransactionFormData,
} from '@/types'
import { SEED_TRANSACTIONS } from '@/lib/mockData'
import { mockApi } from '@/lib/mockApi'
import { LS_KEYS, DEFAULT_PAGE_SIZE } from '@/lib/constants'

// ============================================================
// DEFAULT FILTER STATE
// ============================================================

export const DEFAULT_FILTERS: TransactionFilters = {
  search: '',
  type: '',
  category: '',
  dateFrom: '',
  dateTo: '',
  amountMin: '',
  amountMax: '',
}

export const DEFAULT_SORT: SortConfig = {
  field: 'date',
  direction: 'desc',
}

// ============================================================
// TRANSACTION STORE
// ============================================================

interface TransactionStore {
  transactions: Transaction[]
  filters: TransactionFilters
  sort: SortConfig
  currentPage: number
  perPage: number
  isLoading: boolean
  budget: number

  // Actions
  loadTransactions: () => Promise<void>
  addTransaction: (data: TransactionFormData) => Promise<void>
  updateTransaction: (id: string, data: TransactionFormData) => Promise<void>
  deleteTransaction: (id: string) => Promise<void>
  setFilter: (key: keyof TransactionFilters, value: string) => void
  setFilters: (filters: Partial<TransactionFilters>) => void
  resetFilters: () => void
  setSort: (sort: SortConfig) => void
  setPage: (page: number) => void
  setPerPage: (perPage: number) => void
  setBudget: (amount: number) => void
  resetToSeed: () => void
}

export const useTransactionStore = create<TransactionStore>()(
  persist(
    (set, get) => ({
      transactions: SEED_TRANSACTIONS,
      filters: DEFAULT_FILTERS,
      sort: DEFAULT_SORT,
      currentPage: 1,
      perPage: DEFAULT_PAGE_SIZE,
      isLoading: false,
      budget: 50000,

      loadTransactions: async () => {
        // Data is already in store via localStorage persist
        // This simulates a "refresh" scenario
        set({ isLoading: true })
        await mockApi.getTransactions()
        set({ isLoading: false })
      },

      addTransaction: async (data: TransactionFormData) => {
        set({ isLoading: true })
        const newTx = await mockApi.createTransaction(data)
        set((state) => ({
          transactions: [newTx, ...state.transactions],
          isLoading: false,
          currentPage: 1,
        }))
      },

      updateTransaction: async (id: string, data: TransactionFormData) => {
        set({ isLoading: true })
        const updated = await mockApi.updateTransaction(id, data)
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? updated : t
          ),
          isLoading: false,
        }))
      },

      deleteTransaction: async (id: string) => {
        set({ isLoading: true })
        await mockApi.deleteTransaction(id)
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
          isLoading: false,
        }))
      },

      setFilter: (key, value) => {
        set((state) => ({
          filters: { ...state.filters, [key]: value },
          currentPage: 1,
        }))
      },

      setFilters: (filters) => {
        set((state) => ({
          filters: { ...state.filters, ...filters },
          currentPage: 1,
        }))
      },

      resetFilters: () => {
        set({ filters: DEFAULT_FILTERS, currentPage: 1 })
      },

      setSort: (sort) => {
        set({ sort, currentPage: 1 })
      },

      setPage: (page) => set({ currentPage: page }),

      setPerPage: (perPage) => set({ perPage, currentPage: 1 }),

      setBudget: (amount) => set({ budget: amount }),

      resetToSeed: () => {
        set({
          transactions: SEED_TRANSACTIONS,
          filters: DEFAULT_FILTERS,
          sort: DEFAULT_SORT,
          currentPage: 1,
        })
      },
    }),
    {
      name: LS_KEYS.TRANSACTIONS,
      partialize: (state) => ({
        transactions: state.transactions,
        budget: state.budget,
      }),
    }
  )
)
