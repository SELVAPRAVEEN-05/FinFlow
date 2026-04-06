'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'
import { Role } from '@/types'

interface RouteGuardProps {
  children: React.ReactNode
  requiredRole?: Role
}

export function RouteGuard({ children, requiredRole }: RouteGuardProps) {
  const router = useRouter()
  const { isAuthenticated, role } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/login')
      return
    }
    if (requiredRole && role !== requiredRole) {
      // Redirect to their own dashboard if accessing wrong role route
      router.replace(role === 'admin' ? '/admin/dashboard' : '/users/dashboard')
    }
  }, [isAuthenticated, role, requiredRole, router])

  if (!isAuthenticated) return null
  if (requiredRole && role !== requiredRole) return null

  return <>{children}</>
}
