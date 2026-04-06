'use client'

import { usePathname, useRouter } from 'next/navigation'
import { Moon, Sun, Shield, User, LogOut, RefreshCw } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { useUIStore } from '@/store/uiStore'
import { cn } from '@/lib/utils'
import toast from 'react-hot-toast'

const PAGE_TITLES: Record<string, { title: string; sub: string }> = {
  '/admin/dashboard': { title: 'Dashboard', sub: 'FinFlow / Dashboard' },
  '/admin/transactions': { title: 'Transactions', sub: 'FinFlow / Transactions' },
  '/admin/insights': { title: 'Insights', sub: 'FinFlow / Insights' },
  '/users/dashboard': { title: 'Dashboard', sub: 'FinFlow / Dashboard' },
  '/users/transactions': { title: 'Transactions', sub: 'FinFlow / Transactions' },
  '/users/insights': { title: 'Insights', sub: 'FinFlow / Insights' },
}

export function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const { role, switchRole, logout } = useAuthStore()
  const { darkMode, toggleDarkMode } = useUIStore()

  const pageInfo = PAGE_TITLES[pathname] || { title: 'FinFlow', sub: 'Finance Dashboard' }
  const isAdmin = role === 'admin'

  const handleSwitchRole = () => {
    const newRole = isAdmin ? 'user' : 'admin'
    switchRole(newRole)
    router.push(newRole === 'admin' ? '/admin/dashboard' : '/users/dashboard')
    toast.success(`Switched to ${newRole === 'admin' ? 'Admin' : 'User'} role`)
  }

  const handleLogout = () => {
    logout()
    toast.success('Signed out successfully')
    router.push('/login')
  }

  return (
    <header className="h-[60px] flex-shrink-0 flex items-center px-6 bg-[var(--color-surface)] border-b border-[var(--color-border)]">
      {/* Page info */}
      <div>
        <h1 className="text-[15px] font-semibold text-[var(--color-text)] leading-tight">
          {pageInfo.title}
        </h1>
        <p className="text-[11px] text-[var(--color-text-3)]">{pageInfo.sub}</p>
      </div>

      <div className="flex-1" />

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* Role indicator + switcher */}
        <button
          onClick={handleSwitchRole}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 border',
            isAdmin
              ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-500/20 hover:bg-amber-100 dark:hover:bg-amber-500/20'
              : 'bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-500/20 hover:bg-blue-100 dark:hover:bg-blue-500/20'
          )}
          title="Switch role (demo)"
        >
          {isAdmin ? <Shield size={12} /> : <User size={12} />}
          <span>{isAdmin ? 'Admin' : 'User'}</span>
          <RefreshCw size={10} className="opacity-60" />
        </button>

        {/* Dark mode toggle */}
        <button
          onClick={toggleDarkMode}
          className="btn-icon"
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Avatar */}
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center cursor-pointer flex-shrink-0">
          {isAdmin ? (
            <Shield size={15} className="text-white" />
          ) : (
            <User size={15} className="text-white" />
          )}
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="btn-icon text-[var(--color-text-3)] hover:text-red-500 hover:border-red-300 hover:bg-red-50 dark:hover:bg-red-500/10"
          title="Sign out"
        >
          <LogOut size={16} />
        </button>
      </div>
    </header>
  )
}
