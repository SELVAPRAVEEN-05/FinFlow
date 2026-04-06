'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { useTransactionStore } from '@/store/transactionStore'
import { Transaction, TransactionFormData, TransactionFormErrors, Category, TransactionType } from '@/types'
import { CATEGORIES_BY_TYPE } from '@/lib/constants'
import { getTodayISO, cn } from '@/lib/utils'
import { Spinner } from '@/components/ui'

// ============================================================
// TRANSACTION MODAL
// ============================================================

interface TransactionModalProps {
  isOpen: boolean
  onClose: () => void
  editingTransaction?: Transaction | null
}

const INITIAL_FORM: TransactionFormData = {
  description: '',
  amount: '',
  category: 'Food',
  type: 'expense',
  date: getTodayISO(),
}

export function TransactionModal({ isOpen, onClose, editingTransaction }: TransactionModalProps) {
  const { addTransaction, updateTransaction, isLoading } = useTransactionStore()
  const [form, setForm] = useState<TransactionFormData>(INITIAL_FORM)
  const [errors, setErrors] = useState<TransactionFormErrors>({})

  // Populate form when editing
  useEffect(() => {
    if (editingTransaction) {
      setForm({
        description: editingTransaction.description,
        amount: editingTransaction.amount.toString(),
        category: editingTransaction.category,
        type: editingTransaction.type,
        date: editingTransaction.date,
      })
    } else {
      setForm({ ...INITIAL_FORM, date: getTodayISO() })
    }
    setErrors({})
  }, [editingTransaction, isOpen])

  // Update category when type changes
  const handleTypeChange = (type: TransactionType) => {
    const cats = CATEGORIES_BY_TYPE[type]
    setForm((prev) => ({ ...prev, type, category: cats[0] }))
  }

  const validate = (): boolean => {
    const errs: TransactionFormErrors = {}
    if (!form.description.trim()) errs.description = 'Description is required'
    if (!form.amount || isNaN(parseFloat(form.amount)) || parseFloat(form.amount) <= 0)
      errs.amount = 'Enter a valid positive amount'
    if (!form.date) errs.date = 'Date is required'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    try {
      if (editingTransaction) {
        await updateTransaction(editingTransaction.id, form)
        toast.success('Transaction updated successfully')
      } else {
        await addTransaction(form)
        toast.success('Transaction added successfully')
      }
      onClose()
    } catch {
      toast.error('Something went wrong. Please try again.')
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="w-full max-w-md bg-[var(--color-surface)] rounded-2xl border border-[var(--color-border)] shadow-[var(--shadow-xl)] pointer-events-auto overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)]">
                <h2 className="text-[15px] font-semibold text-[var(--color-text)]">
                  {editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
                </h2>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--color-text-3)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface-2)] transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Body */}
              <div className="px-6 py-5 space-y-4">
                {/* Type */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-[var(--color-text-3)] mb-2">
                    Type
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['expense', 'income'] as TransactionType[]).map((t) => (
                      <button
                        key={t}
                        onClick={() => handleTypeChange(t)}
                        className={cn(
                          'py-2.5 rounded-lg text-sm font-semibold border transition-all duration-150 capitalize',
                          form.type === t
                            ? t === 'income'
                              ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-500 text-emerald-600 dark:text-emerald-400'
                              : 'bg-red-50 dark:bg-red-500/10 border-red-400 text-red-600 dark:text-red-400'
                            : 'border-[var(--color-border)] text-[var(--color-text-2)] hover:bg-[var(--color-surface-2)]'
                        )}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-[var(--color-text-3)] mb-2">
                    Description
                  </label>
                  <input
                    type="text"
                    value={form.description}
                    onChange={(e) => { setForm((p) => ({ ...p, description: e.target.value })); setErrors((p) => ({ ...p, description: '' })) }}
                    placeholder="e.g. Grocery at DMart"
                    className={cn('input', errors.description && 'border-red-400 focus:ring-red-400')}
                  />
                  {errors.description && <FieldError msg={errors.description} />}
                </div>

                {/* Amount & Date */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-[var(--color-text-3)] mb-2">
                      Amount (₹)
                    </label>
                    <input
                      type="number"
                      value={form.amount}
                      onChange={(e) => { setForm((p) => ({ ...p, amount: e.target.value })); setErrors((p) => ({ ...p, amount: '' })) }}
                      placeholder="0.00"
                      min="1"
                      className={cn('input', errors.amount && 'border-red-400 focus:ring-red-400')}
                    />
                    {errors.amount && <FieldError msg={errors.amount} />}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-[var(--color-text-3)] mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => { setForm((p) => ({ ...p, date: e.target.value })); setErrors((p) => ({ ...p, date: '' })) }}
                      className={cn('input', errors.date && 'border-red-400 focus:ring-red-400')}
                    />
                    {errors.date && <FieldError msg={errors.date} />}
                  </div>
                </div>

                {/* Category */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-[var(--color-text-3)] mb-2">
                    Category
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES_BY_TYPE[form.type].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setForm((p) => ({ ...p, category: cat }))}
                        className={cn(
                          'px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-150',
                          form.category === cat
                            ? 'bg-emerald-500 text-white border-emerald-500'
                            : 'border-[var(--color-border)] text-[var(--color-text-2)] hover:bg-[var(--color-surface-2)]'
                        )}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="px-6 py-4 border-t border-[var(--color-border)] flex justify-end gap-2.5">
                <button onClick={onClose} className="btn-secondary">Cancel</button>
                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="btn-primary min-w-[130px] justify-center"
                >
                  {isLoading ? (
                    <><Spinner size={15} /> Saving...</>
                  ) : editingTransaction ? 'Update Transaction' : 'Add Transaction'}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function FieldError({ msg }: { msg: string }) {
  return (
    <div className="flex items-center gap-1 mt-1.5 text-xs text-red-500">
      <AlertCircle size={11} />
      <span>{msg}</span>
    </div>
  )
}
