import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const Ctx = createContext(null)
export const MAX_COMPARE = 3

export function CompareProvider({ children }) {
  const [slugs, setSlugs] = useState([])
  const toggle = useCallback((slug) => {
    setSlugs((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : s.length >= MAX_COMPARE ? s : [...s, slug]))
  }, [])
  const set = useCallback((next) => setSlugs(next.slice(0, MAX_COMPARE)), [])
  const clear = useCallback(() => setSlugs([]), [])
  const value = useMemo(() => ({ slugs, toggle, set, clear }), [slugs, toggle, set, clear])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useCompare = () => useContext(Ctx)
