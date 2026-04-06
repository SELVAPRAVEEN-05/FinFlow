'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Layers, Shield, User, TrendingUp, Wallet } from 'lucide-react'
import toast from 'react-hot-toast'
import { useAuthStore } from '@/store/authStore'
import { Role } from '@/types'
import { cn } from '@/lib/utils'

export default function LoginPage() {
  const router = useRouter()
  const { login, isAuthenticated, role } = useAuthStore()

  const [email, setEmail] = useState('demo@finflow.app')
  const [password, setPassword] = useState('demo1234')
  const [selectedRole, setSelectedRole] = useState<Role>('admin')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      router.replace(role === 'admin' ? '/admin/dashboard' : '/users/dashboard')
    }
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
    // Simulate API call
    await new Promise((r) => setTimeout(r, 800))
    login(email, selectedRole)
    toast.success(`Welcome back! Signed in as ${selectedRole === 'admin' ? 'Administrator' : 'User'}`)
    router.push(selectedRole === 'admin' ? '/admin/dashboard' : '/users/dashboard')
    setIsLoading(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleLogin()
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)] px-4 py-10">
      <div className="relative w-full max-w-6xl overflow-hidden rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-xl)]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-36 -right-40 w-96 h-96 rounded-full bg-emerald-500 opacity-[0.06] blur-3xl" />
          <div className="absolute -bottom-36 -left-40 w-96 h-96 rounded-full bg-sky-500 opacity-[0.06] blur-3xl" />
        </div>

        <div className="grid min-h-[560px] grid-cols-1 lg:grid-cols-[1.3fr_1fr]">
          <div className="relative hidden lg:flex flex-col justify-between gap-8 p-12 text-white bg-gradient-to-br from-emerald-500 via-cyan-500 to-slate-800">
            <div className="relative z-10 space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-xl flex items-center justify-center shadow-lg">
                  <Layers size={22} className="text-white" />
                </div>
                <span className="text-xl font-semibold tracking-tight">FinFlow</span>
              </div>
              <div className="space-y-4">
                <h2 className="text-4xl font-semibold leading-tight">Your money, under control.</h2>
                <p className="max-w-sm text-base text-white/85">
                  Track every rupee, understand your spending patterns, and build financial confidence with a clean, secure dashboard.
                </p>
              </div>
              <div className="space-y-4">
                {[
                  { icon: <Shield size={16} />, label: 'Bank-grade security' },
                  { icon: <TrendingUp size={16} />, label: 'Real-time insights & alerts' },
                  { icon: <Wallet size={16} />, label: 'Smart spending analytics' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3 rounded-3xl bg-white/10 p-4">
                    <div className="w-10 h-10 rounded-2xl bg-white/15 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <p className="text-sm font-medium text-white">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative z-10 flex items-center justify-between rounded-3xl bg-white/10 p-5 border border-white/10">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-white/75">FinanceOS</p>
                <p className="mt-2 text-sm text-white/90">Built for demo purposes.</p>
              </div>
              <div className="w-14 h-14 rounded-3xl bg-white/10 flex items-center justify-center">
                <span className="text-lg font-semibold text-white">₹</span>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative z-10 px-8 py-10 sm:px-10 sm:py-12"
          >
            <div className="flex items-center gap-3 mb-8 justify-center lg:justify-start">
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-md">
                <Layers size={20} className="text-white" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-text-3)]">FinFlow</p>
                <h1 className="text-3xl font-semibold text-[var(--color-text)]">Welcome back</h1>
              </div>
            </div>

            <div className="bg-[var(--color-surface)] rounded-3xl border border-[var(--color-border)] shadow-sm overflow-hidden">
              <div className="px-8 pt-8 pb-6 border-b border-[var(--color-border)]">
                <p className="text-sm text-[var(--color-text-2)]">
                  Sign in to your finance dashboard
                </p>
              </div>

              <div className="px-8 py-6 space-y-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-[var(--color-text-3)] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: '' })) }}
                    onKeyDown={handleKeyDown}
                    placeholder="you@company.com"
                    className={cn(
                      'input',
                      errors.email && 'border-red-500 focus:ring-red-500'
                    )}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-500">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-[var(--color-text-3)] mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: '' })) }}
                      onKeyDown={handleKeyDown}
                      placeholder="••••••••"
                      className={cn(
                        'input pr-10',
                        errors.password && 'border-red-500 focus:ring-red-500'
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((p) => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-3)] hover:text-[var(--color-text-2)] transition-colors"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1.5 text-xs text-red-500">{errors.password}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide text-[var(--color-text-3)] mb-2">
                    Sign In As
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {([
                      { role: 'admin', label: 'Admin', sub: 'Full access', Icon: Shield },
                      { role: 'user', label: 'User', sub: 'View only', Icon: User },
                    ] as const).map(({ role, label, sub, Icon }) => (
                      <button
                        key={role}
                        onClick={() => setSelectedRole(role)}
                        className={cn(
                          'flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all duration-150',
                          selectedRole === role
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10'
                            : 'border-[var(--color-border)] bg-[var(--color-surface-2)] hover:border-[var(--color-border-2)]'
                        )}
                      >
                        <div className={cn(
                          'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0',
                          selectedRole === role
                            ? 'bg-emerald-500 text-white'
                            : 'bg-[var(--color-surface-3)] text-[var(--color-text-3)]'
                        )}>
                          <Icon size={15} />
                        </div>
                        <div>
                          <div className={cn(
                            'text-sm font-semibold',
                            selectedRole === role ? 'text-emerald-600 dark:text-emerald-400' : 'text-[var(--color-text)]'
                          )}>{label}</div>
                          <div className="text-xs text-[var(--color-text-3)]">{sub}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleLogin}
                  disabled={isLoading}
                  className="btn-primary w-full justify-center py-3 text-base mt-2 disabled:opacity-70"
                >
                  {isLoading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Signing in...
                    </span>
                  ) : 'Sign in to Dashboard'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
