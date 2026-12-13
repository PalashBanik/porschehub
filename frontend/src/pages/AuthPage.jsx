import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Notice } from '../components/State'

export default function AuthPage({ mode }) {
  const isLogin = mode === 'login'
  const { login, register } = useAuth()
  const nav = useNavigate()
  const loc = useLocation()
  const [form, setForm] = useState({ displayName: '', email: '', password: '' })
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)

  const change = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const fe = (k) => error?.errors?.[k]

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      const user = isLogin ? await login(form.email, form.password) : await register(form)
      nav(loc.state?.from || (user.role === 'ADMIN' ? '/admin' : '/'), { replace: true })
    } catch (err) {
      setError(err)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid min-h-screen items-center px-[5vw] pb-10 pt-28 lg:grid-cols-2 lg:gap-16">
      <div>
        <h1 className="display t-xl">{isLogin ? 'Welcome back' : 'Join the garage'}</h1>
        <p className="mt-5 max-w-md text-lg text-muted">
          {isLogin ? 'Log in to see your favorites and test-drive requests.' : 'Save favorites and follow your test-drive requests.'}
        </p>
      </div>
      <form onSubmit={submit} className="mt-10 max-w-md space-y-5 lg:mt-0" noValidate>
        {!isLogin && <Field id="displayName" label="Your name" value={form.displayName} onChange={change('displayName')} error={fe('displayName')} autoComplete="name" />}
        <Field id="email" label="Email" type="email" value={form.email} onChange={change('email')} error={fe('email')} autoComplete="email" />
        <Field id="password" label="Password" type="password" value={form.password} onChange={change('password')} error={fe('password')}
          autoComplete={isLogin ? 'current-password' : 'new-password'} hint={isLogin ? null : 'At least 8 characters.'} />
        {error && !error.errors && <Notice>{error.message}</Notice>}
        <button className="btn btn-primary w-full" disabled={busy}>{busy ? 'Please wait…' : isLogin ? 'Log in' : 'Create account'}</button>
        <p className="text-sm text-muted">
          {isLogin ? 'New here? ' : 'Already have an account? '}
          <Link to={isLogin ? '/register' : '/login'} state={loc.state} className="font-semibold text-fg underline">
            {isLogin ? 'Create an account' : 'Log in'}
          </Link>
        </p>
      </form>
    </div>
  )
}

function Field({ id, label, error, hint, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">{label}</label>
      <input id={id} className="field" aria-invalid={!!error} required {...props} />
      {error ? <p className="mt-1 text-sm text-[#d5001c]">{error}</p> : hint && <p className="mt-1 text-sm text-muted">{hint}</p>}
    </div>
  )
}
