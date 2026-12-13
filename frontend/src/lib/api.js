// Tiny fetch wrapper: adds the JWT, parses JSON, turns errors into ApiError.
const BASE = import.meta.env.VITE_API_URL || ''

let token = null
try { token = localStorage.getItem('token') } catch { /* storage unavailable */ }

export const getToken = () => token
export function setToken(t) {
  token = t
  try { t ? localStorage.setItem('token', t) : localStorage.removeItem('token') } catch { /* ignore */ }
}

export class ApiError extends Error {
  constructor(status, message, errors) {
    super(message)
    this.status = status
    this.errors = errors || null // field -> message, for validation errors
  }
}

async function request(method, path, body) {
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`
  let res
  try {
    res = await fetch(BASE + path, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined })
  } catch {
    throw new ApiError(0, 'Cannot reach the server. Check that the backend is running.')
  }
  if (res.status === 204) return null
  let data = null
  try { data = await res.json() } catch { /* empty body */ }
  if (!res.ok) throw new ApiError(res.status, data?.message || `Request failed (${res.status})`, data?.errors)
  return data
}

export const api = {
  get: (p) => request('GET', p),
  post: (p, b) => request('POST', p, b),
  put: (p, b) => request('PUT', p, b),
  patch: (p, b) => request('PATCH', p, b),
  del: (p) => request('DELETE', p),
}
