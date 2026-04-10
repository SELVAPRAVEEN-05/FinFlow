'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Shield, User } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuthStore } from '@/store/authStore'
import { Role } from '@/types'
import { cn } from '@/lib/utils'

const MONTHS = ['O', 'N', 'D', 'J', 'F', 'M', 'A']
const SPEND_VALS = [62, 78, 55, 90, 45, 70, 85]
const MAX_VAL = 90

const TRANSACTIONS = [
  { id: 'S', name: 'Salary credit', cat: 'Income', amt: '+₹85,000', credit: true },
  { id: 'Z', name: 'Zomato', cat: 'Food & Drink', amt: '−₹649', credit: false },
  { id: 'A', name: 'Amazon', cat: 'Shopping', amt: '−₹2,399', credit: false },
]

export default function LoginPage() {
  const router = useRouter()
  const { login, isAuthenticated, role } = useAuthStore()

  const [email, setEmail] = useState('demo@finflow.app')
  const [password, setPassword] = useState('demo1234')
  const [selectedRole, setSelectedRole] = useState<Role>('admin')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  useEffect(() => {
    if (isAuthenticated)
      router.replace(role === 'admin' ? '/admin/dashboard' : '/users/dashboard')
  }, [isAuthenticated, role, router])

  const validate = () => {
    const errs: typeof errors = {}
    if (!email) errs.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Enter a valid email'
    if (!password) errs.password = 'Password is required'
    else if (password.length < 6) errs.password = 'Password must be at least 6 characters'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleLogin = async () => {
    if (!validate()) return
    setIsLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    login(email, selectedRole)
    toast.success(`Welcome back! Signed in as ${selectedRole === 'admin' ? 'Administrator' : 'User'}`)
    router.push(selectedRole === 'admin' ? '/admin/dashboard' : '/users/dashboard')
    setIsLoading(false)
  }

  return (
    <div className="grid h-screen grid-cols-1 lg:grid-cols-2 overflow-hidden">

      {/* ── LEFT PANEL ── */}
      <div className="relative hidden lg:flex flex-col gap-8 p-12 bg-[#0f1f2e] overflow-hidden">
        {/* decorative rings */}
        <div className="pointer-events-none absolute -top-20 -right-24 w-80 h-80 rounded-full border border-emerald-500/10" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 w-52 h-52 rounded-full border border-emerald-500/8" />

        {/* Logo */}
        <div className="flex items-center gap-2.5 relative z-10">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-emerald-400 font-semibold text-sm">
            ₹
          </div>
          <span className="text-slate-200 text-sm font-medium tracking-wide">FinFlow</span>
        </div>

        {/* Headline */}
        <div className="relative z-10">
          <h2 className="text-slate-100 text-2xl font-medium leading-snug">
            Your complete financial<br />picture, at a glance.
          </h2>
          <p className="mt-2.5 text-slate-400 text-[13px] leading-relaxed max-w-sm">
            Live dashboards, smart analytics, and real-time alerts — all in one secured place.
          </p>
        </div>

        {/* Mock Dashboard */}
        <div className="relative z-10 bg-[#0b1724] rounded-2xl border border-[#1e3a52] p-5 flex flex-col gap-3 flex-1">
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-[10px] uppercase tracking-widest">Overview · Apr 2026</span>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full px-2.5 py-0.5">● Live</span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Balance', val: '₹2.4L', chg: '↑ 8.2%', up: true },
              { label: 'Spent', val: '₹38K', chg: '↑ 4.1%', up: false },
              { label: 'Saved', val: '₹12K', chg: '↑ 12%', up: true },
            ].map((s) => (
              <div key={s.label} className="bg-[#091520] rounded-xl border border-[#1e3a52] p-2.5">
                <div className="text-slate-500 text-[10px] mb-1">{s.label}</div>
                <div className="text-slate-200 text-sm font-medium">{s.val}</div>
                <div className={cn('text-[10px] mt-1', s.up ? 'text-emerald-400' : 'text-red-400')}>{s.chg}</div>
              </div>
            ))}
          </div>

          {/* Bar chart */}
          <div className="bg-[#091520] rounded-xl border border-[#1e3a52] p-3">
            <div className="text-slate-500 text-[10px] mb-2">Monthly spending</div>
            <div className="flex items-end gap-1.5 h-12">
              {SPEND_VALS.map((v, i) => (
                <div
                  key={i}
                  className={cn('flex-1 rounded-t-sm', i === SPEND_VALS.length - 1 ? 'bg-emerald-400' : 'bg-[#1e3a52]')}
                  style={{ height: `${Math.round((v / MAX_VAL) * 100)}%` }}
                />
              ))}
            </div>
            <div className="flex gap-1.5 mt-1.5">
              {MONTHS.map((m) => (
                <div key={m} className="flex-1 text-center text-[9px] text-slate-600">{m}</div>
              ))}
            </div>
          </div>

          {/* Transactions */}
          <div className="flex flex-col gap-1.5">
            <div className="text-slate-500 text-[10px] uppercase tracking-widest">Recent transactions</div>
            {TRANSACTIONS.map((t) => (
              <div key={t.id} className="flex items-center gap-2.5 bg-[#091520] rounded-xl border border-[#1e3a52] px-3 py-2">
                <div className={cn(
                  'w-6 h-6 rounded-lg text-xs font-semibold flex items-center justify-center flex-shrink-0',
                  t.credit ? 'bg-emerald-500/15 text-emerald-400' : t.id === 'Z' ? 'bg-red-500/15 text-red-400' : 'bg-blue-500/15 text-blue-400'
                )}>
                  {t.id}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-slate-300 text-[12px]">{t.name}</div>
                  <div className="text-slate-600 text-[10px]">{t.cat}</div>
                </div>
                <div className={cn('text-[12px] font-medium', t.credit ? 'text-emerald-400' : 'text-red-400')}>{t.amt}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="flex items-center justify-center px-8 py-12 bg-[var(--color-bg)] border-l border-[var(--color-border)]"
      >
        <div className="w-full max-w-sm flex flex-col gap-5">
          {/* Logo + heading */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center text-white font-semibold text-sm">₹</div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-3)]">FinFlow</p>
              <h1 className="text-2xl font-medium text-[var(--color-text)]">Welcome back</h1>
            </div>
          </div>
          <p className="text-sm text-[var(--color-text-2)] -mt-2">Sign in to your finance dashboard</p>
          <hr className="border-t border-[var(--color-border)]" />

          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-3)]">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: '' })) }}
              onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              placeholder="you@company.com"
              className={cn('input', errors.email && 'border-red-500 focus:ring-red-500')}
            />
            {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-3)]">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: '' })) }}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
                placeholder="••••••••"
                className={cn('input pr-10', errors.password && 'border-red-500 focus:ring-red-500')}
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-3)] hover:text-[var(--color-text-2)] transition-colors"
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-red-500">{errors.password}</p>}
          </div>

          {/* Role */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-text-3)]">Sign In As</label>
            <div className="grid grid-cols-2 gap-2">
              {([
                { role: 'admin', label: 'Admin', sub: 'Full access', Icon: Shield },
                { role: 'user', label: 'User', sub: 'View only', Icon: User },
              ] as const).map(({ role, label, sub, Icon }) => (
                <button
                  key={role}
                  onClick={() => setSelectedRole(role)}
                  className={cn(
                    'flex items-center gap-2.5 p-3 rounded-xl border text-left transition-all',
                    selectedRole === role
                      ? 'border-emerald-500 bg-emerald-500/5'
                      : 'border-[var(--color-border)] bg-[var(--color-surface-2)] hover:border-[var(--color-border-2)]'
                  )}
                >
                  <div className={cn(
                    'w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0',
                    selectedRole === role ? 'bg-emerald-500 text-white' : 'bg-[var(--color-surface-3)] text-[var(--color-text-3)]'
                  )}>
                    <Icon size={13} />
                  </div>
                  <div>
                    <div className={cn('text-sm font-medium', selectedRole === role ? 'text-emerald-500' : 'text-[var(--color-text)]')}>{label}</div>
                    <div className="text-[11px] text-[var(--color-text-3)]">{sub}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleLogin}
            disabled={isLoading}
            className="btn-primary w-full justify-center py-2.5 text-sm disabled:opacity-70"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Signing in…
              </span>
            ) : 'Sign in to Dashboard'}
          </button>

          <p className="text-center text-xs text-[var(--color-text-3)]">
            Don&apos;t have an account?{' '}
            <span className="text-emerald-500 cursor-pointer hover:underline">Request access</span>
          </p>
        </div>
      </motion.div>
    </div>
  )
}