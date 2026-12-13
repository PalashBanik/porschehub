import { createContext, useCallback, useContext, useState } from 'react'

const Ctx = createContext(null)

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const toggle = useCallback(() => {
    setDark((d) => {
      const next = !d
      document.documentElement.classList.toggle('dark', next)
      try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch { /* ignore */ }
      return next
    })
  }, [])
  return <Ctx.Provider value={{ dark, toggle }}>{children}</Ctx.Provider>
}

export const useTheme = () => useContext(Ctx)
