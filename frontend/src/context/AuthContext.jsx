import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api, getToken, setToken } from '../lib/api'

const Ctx = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)
  const [favIds, setFavIds] = useState([])

  const loadFavs = useCallback(async () => {
    try { setFavIds(await api.get('/api/favorites/ids')) } catch { setFavIds([]) }
  }, [])

  // Restore the session from a saved token
  useEffect(() => {
    (async () => {
      if (getToken()) {
        try { setUser(await api.get('/api/auth/me')); await loadFavs() } catch { setToken(null) }
      }
      setReady(true)
    })()
  }, [loadFavs])

  const finish = async (res) => {
    setToken(res.token)
    setUser(res.user)
    await loadFavs()
    return res.user
  }
  const login = async (email, password) => finish(await api.post('/api/auth/login', { email, password }))
  const register = async (body) => finish(await api.post('/api/auth/register', body))
  const logout = () => { setToken(null); setUser(null); setFavIds([]) }

  const toggleFav = async (carId) => {
    const has = favIds.includes(carId)
    setFavIds((ids) => (has ? ids.filter((i) => i !== carId) : [...ids, carId])) // optimistic
    try {
      if (has) await api.del(`/api/favorites/${carId}`)
      else await api.post(`/api/favorites/${carId}`)
    } catch {
      setFavIds((ids) => (has ? [...ids, carId] : ids.filter((i) => i !== carId))) // roll back
    }
  }

  const value = useMemo(
    () => ({ user, ready, favIds, isAdmin: user?.role === 'ADMIN', login, register, logout, toggleFav }),
    [user, ready, favIds] // eslint-disable-line react-hooks/exhaustive-deps
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useAuth = () => useContext(Ctx)
