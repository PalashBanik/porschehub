import { useEffect, useState } from 'react'
import { api } from './api'

/** GET a path and track loading/error. Pass null to skip. Change `refreshKey` to refetch. */
export function useFetch(path, refreshKey = 0) {
  const [state, setState] = useState({ data: null, error: null, loading: !!path })
  useEffect(() => {
    if (!path) { setState({ data: null, error: null, loading: false }); return }
    let alive = true
    setState((s) => ({ ...s, loading: true, error: null }))
    api.get(path)
      .then((data) => alive && setState({ data, error: null, loading: false }))
      .catch((error) => alive && setState({ data: null, error, loading: false }))
    return () => { alive = false }
  }, [path, refreshKey])
  return state
}
