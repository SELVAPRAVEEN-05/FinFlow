import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Role, User } from '@/types'
import { LS_KEYS } from '@/lib/constants'

// ============================================================
// AUTH STORE
// ============================================================

interface AuthStore {
  isAuthenticated: boolean
  user: User | null
  role: Role

  // Actions
  login: (email: string, role: Role) => void
  logout: () => void
  switchRole: (role: Role) => void
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      role: 'user',

      login: (email: string, role: Role) => {
        const user: User = {
          email,
          name: role === 'admin' ? 'Admin User' : 'View User',
          role,
        }
        set({ isAuthenticated: true, user, role })
      },

      logout: () => {
        set({ isAuthenticated: false, user: null, role: 'user' })
      },

      switchRole: (role: Role) => {
        set((state) => ({
          role,
          user: state.user
            ? {
                ...state.user,
                role,
                name: role === 'admin' ? 'Admin User' : 'View User',
              }
            : null,
        }))
      },
    }),
    {
      name: LS_KEYS.AUTH,
    }
  )
)
