'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  ArrowLeftRight,
  TrendingUp,
  Layers,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Shield,
  User,
} from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { useUIStore } from '@/store/uiStore'
import { cn } from '@/lib/utils'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'

const NAV_ITEMS = {
  admin: [
    { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Transactions', href: '/admin/transactions', icon: ArrowLeftRight },
    { label: 'Insights', href: '/admin/insights', icon: TrendingUp },
  ],
  user: [
    { label: 'Dashboard', href: '/users/dashboard', icon: LayoutDashboard },
    { label: 'Transactions', href: '/users/transactions', icon: ArrowLeftRight },
    { label: 'Insights', href: '/users/insights', icon: TrendingUp },
  ],
}

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { role, user, logout } = useAuthStore()
  const { sidebarCollapsed, toggleSidebar } = useUIStore()

  const navItems = NAV_ITEMS[role]

  const handleLogout = () => {
    logout()
    toast.success('Signed out successfully')
    router.push('/login')
  }

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 68 : 220 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="flex-shrink-0 h-screen flex flex-col bg-[var(--color-surface)] border-r border-[var(--color-border)] overflow-hidden"
      style={{ minWidth: sidebarCollapsed ? 68 : 220 }}
    >
      {/* Logo */}
      <div className="h-[60px] flex items-center px-4 border-b border-[var(--color-border)] flex-shrink-0">
        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
          <Layers size={16} className="text-white" />
        </div>
        <AnimatePresence>
          {!sidebarCollapsed && (
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.2 }}
              className="ml-2.5 text-[15px] font-semibold text-[var(--color-text)] whitespace-nowrap"
            >
              FinFlow
            </motion.span>
          )}
        </AnimatePresence>
        <button
          onClick={toggleSidebar}
          className={cn(
            'ml-auto flex-shrink-0 w-6 h-6 rounded-md flex items-center justify-center',
            'text-[var(--color-text-3)] hover:text-[var(--color-text-2)] hover:bg-[var(--color-surface-2)]',
            'transition-colors duration-150'
          )}
        >
          {sidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-0.5">
        {!sidebarCollapsed && (
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--color-text-3)] px-2 pb-2">
            Main
          </p>
        )}
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href
          return (
            <Link key={href} href={href}>
              <div
                className={cn(
                  'flex items-center gap-2.5 px-2.5 py-2.5 rounded-lg cursor-pointer transition-all duration-150 group relative',
                  isActive
                    ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                    : 'text-[var(--color-text-2)] hover:bg-[var(--color-surface-2)] hover:text-[var(--color-text)]'
                )}
              >
                <Icon
                  size={18}
                  className={cn(
                    'flex-shrink-0',
                    isActive ? 'text-emerald-500' : ''
                  )}
                />
                <AnimatePresence>
                  {!sidebarCollapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="text-[13px] font-medium whitespace-nowrap overflow-hidden"
                    >
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {isActive && (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-emerald-500 rounded-l-full" />
                )}
                {/* Tooltip when collapsed */}
                {sidebarCollapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-[var(--color-text)] text-[var(--color-surface)] text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                    {label}
                  </div>
                )}
              </div>
            </Link>
          )
        })}
      </nav>

      {/* User + Logout */}
      <div className="border-t border-[var(--color-border)] p-3 flex-shrink-0">
        <div className={cn('flex items-center gap-2.5', sidebarCollapsed && 'justify-center')}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-blue-500 flex items-center justify-center flex-shrink-0">
            {role === 'admin' ? (
              <Shield size={14} className="text-white" />
            ) : (
              <User size={14} className="text-white" />
            )}
          </div>
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 min-w-0"
              >
                <p className="text-[13px] font-medium text-[var(--color-text)] truncate">
                  {user?.name || 'User'}
                </p>
                <p className="text-[11px] text-[var(--color-text-3)] capitalize">{role}</p>
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={handleLogout}
                className="flex-shrink-0 w-7 h-7 rounded-md flex items-center justify-center text-[var(--color-text-3)] hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                title="Sign out"
              >
                <LogOut size={14} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  )
}
