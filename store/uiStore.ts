import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { LS_KEYS } from '@/lib/constants'

// ============================================================
// UI STORE
// ============================================================

interface UIStore {
  sidebarCollapsed: boolean
  darkMode: boolean
  mobileMenuOpen: boolean

  // Actions
  toggleSidebar: () => void
  setSidebarCollapsed: (collapsed: boolean) => void
  toggleDarkMode: () => void
  setDarkMode: (dark: boolean) => void
  toggleMobileMenu: () => void
  closeMobileMenu: () => void
}

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      darkMode: false,
      mobileMenuOpen: false,

      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

      setSidebarCollapsed: (collapsed) =>
        set({ sidebarCollapsed: collapsed }),

      toggleDarkMode: () =>
        set((state) => ({ darkMode: !state.darkMode })),

      setDarkMode: (dark) => set({ darkMode: dark }),

      toggleMobileMenu: () =>
        set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),

      closeMobileMenu: () => set({ mobileMenuOpen: false }),
    }),
    {
      name: LS_KEYS.SIDEBAR,
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed,
        darkMode: state.darkMode,
      }),
    }
  )
)
