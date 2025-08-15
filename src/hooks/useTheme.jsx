import { useState, useEffect } from 'react'

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    return localStorage.theme || 
           (window.matchMedia("(prefers-color-scheme: dark)").matches ? 'dark' : 'light')
  })

  let isDark = !(theme === 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.theme = theme
    isDark = !isDark
  }, [theme])

  return [theme, setTheme, isDark]
}