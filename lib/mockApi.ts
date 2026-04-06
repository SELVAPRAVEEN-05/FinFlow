import { Transaction, TransactionFormData } from '@/types'
import { generateId, sleep } from '@/lib/utils'
import { API_DELAY_SHORT, API_DELAY_MEDIUM } from '@/lib/constants'

// ============================================================
// MOCK API — Simulates async server calls with delays
// ============================================================

export const mockApi = {
  /**
   * Simulate fetching all transactions
   */
  async getTransactions(): Promise<Transaction[]> {
    await sleep(API_DELAY_MEDIUM)
    return [] // actual data comes from store/localStorage
  },

  /**
   * Simulate creating a new transaction
   */
  async createTransaction(data: TransactionFormData): Promise<Transaction> {
    await sleep(API_DELAY_SHORT)
    return {
      id: generateId(),
      date: data.date,
      description: data.description,
      category: data.category,
      type: data.type,
      amount: parseFloat(data.amount),
    }
  },

  /**
   * Simulate updating an existing transaction
   */
  async updateTransaction(
    id: string,
    data: TransactionFormData
  ): Promise<Transaction> {
    await sleep(API_DELAY_SHORT)
    return {
      id,
      date: data.date,
      description: data.description,
      category: data.category,
      type: data.type,
      amount: parseFloat(data.amount),
    }
  },

  /**
   * Simulate deleting a transaction
   */
  async deleteTransaction(id: string): Promise<{ success: boolean }> {
    await sleep(API_DELAY_SHORT)
    return { success: true }
  },
}
