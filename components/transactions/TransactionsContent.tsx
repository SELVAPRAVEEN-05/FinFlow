'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Download, FileJson, ArrowLeftRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuthStore } from '@/store/authStore'
import { useFilteredTransactions } from '@/hooks/useFinance'
import { exportToCSV, exportToJSON } from '@/lib/utils'
import { FiltersBar } from '@/components/transactions/FiltersBar'
import { TransactionsTable } from '@/components/transactions/TransactionsTable'
import { TransactionModal } from '@/components/transactions/TransactionModal'

export function TransactionsContent() {
  const { role } = useAuthStore()
  const { allFiltered } = useFilteredTransactions()
  const [showModal, setShowModal] = useState(false)
  const isAdmin = role === 'admin'

  const handleExportCSV = () => {
    if (!allFiltered.length) { toast.error('No transactions to export'); return }
    exportToCSV(allFiltered, `finflow-transactions-${new Date().toISOString().slice(0, 10)}`)
    toast.success(`Exported ${allFiltered.length} transactions as CSV`)
  }

  const handleExportJSON = () => {
    if (!allFiltered.length) { toast.error('No transactions to export'); return }
    exportToJSON(allFiltered, `finflow-transactions-${new Date().toISOString().slice(0, 10)}`)
    toast.success(`Exported ${allFiltered.length} transactions as JSON`)
  }

  return (
    <div className="p-6 max-w-[1400px]">
      {/* Page header */}
      <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-text)]">Transactions</h1>
          <p className="text-sm text-[var(--color-text-2)] mt-0.5">
            Track, filter, and manage all your financial activity
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button onClick={handleExportCSV} className="btn-secondary text-sm gap-1.5">
            <Download size={14} />CSV
          </button>
          <button onClick={handleExportJSON} className="btn-secondary text-sm gap-1.5">
            <FileJson size={14} />JSON
          </button>
          {isAdmin ? (
            <button onClick={() => setShowModal(true)} className="btn-primary text-sm">
              <Plus size={14} />Add Transaction
            </button>
          ) : (
            <div className="relative group">
              <button disabled className="btn-primary text-sm opacity-50 cursor-not-allowed">
                <Plus size={14} />Add Transaction
              </button>
              <div className="absolute bottom-full right-0 mb-2 px-2.5 py-1.5 bg-[var(--color-text)] text-[var(--color-surface)] text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity">
                Only admin can add transactions
                <div className="absolute top-full right-3 border-4 border-transparent border-t-[var(--color-text)]" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="card overflow-hidden"
      >
        <div className="p-4 border-b border-[var(--color-border)]">
          <FiltersBar />
        </div>
        <TransactionsTable />
      </motion.div>

      <TransactionModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        editingTransaction={null}
      />
    </div>
  )
}
