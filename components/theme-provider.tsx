'use client'

import { useEffect } from 'react'

import { applyTheme, THEME_STORAGE_KEY, useThemeStore } from '@/lib/stores/theme-store'

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const legacyTheme = localStorage.getItem('theme')
    if (legacyTheme === 'light' || legacyTheme === 'dark') {
      localStorage.removeItem('theme')
      useThemeStore.getState().setTheme(legacyTheme)
      return
    }

    const hadStoredPreference = Boolean(localStorage.getItem(THEME_STORAGE_KEY))

    const unsubscribe = useThemeStore.persist.onFinishHydration((state) => {
      if (hadStoredPreference && state) {
        applyTheme(state.theme)
        return
      }

      const isDark = document.documentElement.classList.contains('dark')
      useThemeStore.setState({ theme: isDark ? 'dark' : 'light' })
    })

    useThemeStore.persist.rehydrate()

    return unsubscribe
  }, [])

  return children
}
