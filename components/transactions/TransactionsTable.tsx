'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronUp, ChevronDown, ChevronsUpDown,
  Pencil, Trash2, ArrowLeftRight,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { useTransactionStore } from '@/store/transactionStore'
import { useAuthStore } from '@/store/authStore'
import { useFilteredTransactions } from '@/hooks/useFinance'
import { Transaction, SortField } from '@/types'
import { formatDate, formatCurrency, cn } from '@/lib/utils'
import { CategoryBadge, TypeBadge, AmountDisplay, SkeletonRow, EmptyState } from '@/components/ui'
import { TransactionModal } from './TransactionModal'

// ============================================================
// SORT ICON
// ============================================================

function SortIcon({ field, activeField, direction }: {
  field: SortField
  activeField: SortField
  direction: 'asc' | 'desc'
}) {
  if (field !== activeField) return <ChevronsUpDown size={13} className="text-[var(--color-text-3)]" />
  return direction === 'asc'
    ? <ChevronUp size={13} className="text-emerald-500" />
    : <ChevronDown size={13} className="text-emerald-500" />
}

// ============================================================
// DELETE CONFIRM MODAL
// ============================================================

function DeleteConfirmModal({ id, onConfirm, onCancel }: {
  id: string; onConfirm: () => void; onCancel: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.95, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 12 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)] shadow-[var(--shadow-xl)] p-6 w-full max-w-sm"
      >
        <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-500/15 flex items-center justify-center mx-auto mb-4">
          <Trash2 size={20} className="text-red-500" />
        </div>
        <h3 className="text-[15px] font-semibold text-[var(--color-text)] text-center mb-1">
          Delete Transaction
        </h3>
        <p className="text-sm text-[var(--color-text-2)] text-center mb-5">
          This action cannot be undone. The transaction will be permanently removed.
        </p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="btn-secondary flex-1 justify-center">Cancel</button>
          <button onClick={onConfirm} className="btn-danger flex-1 justify-center">Delete</button>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ============================================================
// TRANSACTIONS TABLE
// ============================================================

export function TransactionsTable() {
  const { sort, setSort, setPage, currentPage, perPage, deleteTransaction, isLoading } = useTransactionStore()
  const { role } = useAuthStore()
  const { items, total, totalPages } = useFilteredTransactions()

  const [editingTx, setEditingTx] = useState<Transaction | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [showModal, setShowModal] = useState(false)

  const isAdmin = role === 'admin'

  const handleSort = (field: SortField) => {
    setSort({
      field,
      direction: sort.field === field && sort.direction === 'desc' ? 'asc' : 'desc',
    })
  }

  const handleEdit = (tx: Transaction) => {
    setEditingTx(tx)
    setShowModal(true)
  }

  const handleDeleteConfirm = async () => {
    if (!deletingId) return
    await deleteTransaction(deletingId)
    setDeletingId(null)
    toast.success('Transaction deleted')
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingTx(null)
  }

  // Pagination range
  const getPageNumbers = () => {
    const pages: (number | '...')[] = []
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - currentPage) <= 1) {
        pages.push(i)
      } else if (Math.abs(i - currentPage) === 2) {
        pages.push('...')
      }
    }
    return Array.from(new Set(pages))
  }

  return (
    <>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="border-b border-[var(--color-border)]">
              {[
                { label: 'Date', field: 'date' as SortField },
                { label: 'Description', field: 'description' as SortField },
                { label: 'Category', field: 'category' as SortField },
                { label: 'Type', field: null },
                { label: 'Amount', field: 'amount' as SortField, right: true },
                { label: 'Actions', field: null, right: true },
              ].map(({ label, field, right }) => (
                <th
                  key={label}
                  className={cn(
                    'px-4 py-3 text-left',
                    'text-[11px] font-semibold uppercase tracking-wide text-[var(--color-text-3)]',
                    field && 'cursor-pointer select-none hover:text-[var(--color-text-2)] transition-colors',
                    right && 'text-right'
                  )}
                  onClick={() => field && handleSort(field)}
                >
                  <div className={cn('flex items-center gap-1', right && 'justify-end')}>
                    {label}
                    {field && <SortIcon field={field} activeField={sort.field} direction={sort.direction} />}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              Array.from({ length: perPage }).map((_, i) => <SkeletonRow key={i} />)
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={6}>
                  <EmptyState
                    icon={<ArrowLeftRight size={24} />}
                    title="No transactions found"
                    subtitle="Try adjusting your filters or add your first transaction"
                  />
                </td>
              </tr>
            ) : (
              <AnimatePresence mode="popLayout">
                {items.map((tx, i) => (
                  <motion.tr
                    key={tx.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, delay: i * 0.03 }}
                    className="border-b border-[var(--color-border)] hover:bg-[var(--color-surface-2)] transition-colors group"
                  >
                    <td className="px-4 py-3 text-xs text-[var(--color-text-3)] whitespace-nowrap font-mono">
                      {formatDate(tx.date)}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium text-[var(--color-text)] line-clamp-1 max-w-[180px]">
                        {tx.description}
                      </span>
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
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        {isAdmin ? (
                          <>
                            <button
                              onClick={() => handleEdit(tx)}
                              className="w-7 h-7 rounded-md border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-3)] hover:text-emerald-500 hover:border-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all opacity-0 group-hover:opacity-100"
                              title="Edit"
                            >
                              <Pencil size={12} />
                            </button>
                            <button
                              onClick={() => setDeletingId(tx.id)}
                              className="w-7 h-7 rounded-md border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-3)] hover:text-red-500 hover:border-red-300 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all opacity-0 group-hover:opacity-100"
                              title="Delete"
                            >
                              <Trash2 size={12} />
                            </button>
                          </>
                        ) : (
                          <div className="relative group/tooltip">
                            <button disabled className="w-7 h-7 rounded-md border border-[var(--color-border)] flex items-center justify-center opacity-30 cursor-not-allowed">
                              <Pencil size={12} />
                            </button>
                            <div className="absolute bottom-full right-0 mb-1.5 px-2 py-1 bg-[var(--color-text)] text-[var(--color-surface)] text-[11px] rounded-md whitespace-nowrap opacity-0 group-hover/tooltip:opacity-100 pointer-events-none transition-opacity z-10">
                              Only admin can edit
                              <div className="absolute top-full right-2 border-4 border-transparent border-t-[var(--color-text)]" />
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-[var(--color-border)]">
          <p className="text-xs text-[var(--color-text-3)]">
            {total} record{total !== 1 ? 's' : ''}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="btn-icon w-8 h-8 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronUp size={14} className="rotate-[-90deg]" />
            </button>
            {getPageNumbers().map((p, i) =>
              p === '...' ? (
                <span key={`ellipsis-${i}`} className="px-1 text-[var(--color-text-3)] text-sm">…</span>
              ) : (
                <button
                  key={p}
                  onClick={() => setPage(p as number)}
                  className={cn(
                    'w-8 h-8 rounded-lg text-xs font-medium transition-all',
                    currentPage === p
                      ? 'bg-emerald-500 text-white border border-emerald-500'
                      : 'border border-[var(--color-border)] text-[var(--color-text-2)] hover:bg-[var(--color-surface-2)]'
                  )}
                >
                  {p}
                </button>
              )
            )}
            <button
              onClick={() => setPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="btn-icon w-8 h-8 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronDown size={14} className="rotate-[-90deg]" />
            </button>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      <TransactionModal
        isOpen={showModal}
        onClose={handleCloseModal}
        editingTransaction={editingTx}
      />

      {/* Delete Confirm */}
      <AnimatePresence>
        {deletingId && (
          <DeleteConfirmModal
            id={deletingId}
            onConfirm={handleDeleteConfirm}
            onCancel={() => setDeletingId(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
