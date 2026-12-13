import { useEffect, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { api } from '../lib/api'
import { useFetch } from '../lib/useFetch'
import { todayLocal } from '../lib/format'
import { useAuth } from '../context/AuthContext'
import { Notice } from '../components/State'

export default function TestDrive() {
  const [sp] = useSearchParams()
  const loc = useLocation()
  const { user } = useAuth()
  const { data: cars } = useFetch('/api/cars')
  const [form, setForm] = useState({ carId: '', fullName: '', email: '', phone: '', preferredDate: '', message: loc.state?.note || '' })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)
  const [done, setDone] = useState(null)

  useEffect(() => {
    if (!cars) return
    const wanted = cars.find((c) => c.slug === sp.get('car'))
    setForm((f) => (f.carId ? f : { ...f, carId: String((wanted || cars[0]).id) }))
  }, [cars, sp])

  useEffect(() => {
    if (user) setForm((f) => ({ ...f, fullName: f.fullName || user.displayName, email: f.email || user.email }))
  }, [user])

  const change = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const fieldError = (key) => error?.errors?.[key]

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      const res = await api.post('/api/test-drives', { ...form, carId: Number(form.carId), phone: form.phone || null, message: form.message || null })
      setDone(res)
    } catch (err) {
      setError(err)
    } finally {
      setBusy(false)
    }
  }

  if (done) {
    return (
      <div className="grid min-h-[70vh] place-items-center px-[5vw] pt-28 text-center">
        <div>
          <h1 className="display t-xl">Request sent</h1>
          <p className="mx-auto mt-5 max-w-lg text-lg text-muted">
            We have your request for the {done.carName} on {done.preferredDate}. We will contact you at {done.email}.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/models" className="btn btn-primary">Back to models</Link>
            {user && <Link to="/account" className="btn btn-ghost">See my requests</Link>}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="px-[5vw] pb-10 pt-32">
      <h1 className="display t-xl">Book a test drive</h1>
      <form onSubmit={submit} className="mt-10 grid max-w-3xl gap-6 sm:grid-cols-2" noValidate>
        <div className="sm:col-span-2">
          <label htmlFor="carId" className="mb-2 block text-sm font-semibold">Model</label>
          <select id="carId" className="field" value={form.carId} onChange={change('carId')} required>
            {(cars || []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <Field id="fullName" label="Full name" value={form.fullName} onChange={change('fullName')} error={fieldError('fullName')} autoComplete="name" />
        <Field id="email" label="Email" type="email" value={form.email} onChange={change('email')} error={fieldError('email')} autoComplete="email" />
        <Field id="phone" label="Phone (optional)" type="tel" value={form.phone} onChange={change('phone')} error={fieldError('phone')} autoComplete="tel" />
        <Field id="preferredDate" label="Preferred date" type="date" min={todayLocal()} value={form.preferredDate} onChange={change('preferredDate')} error={fieldError('preferredDate')} />
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-2 block text-sm font-semibold">Anything we should know? (optional)</label>
          <textarea id="message" rows={4} className="field" value={form.message} onChange={change('message')} maxLength={1000} />
          {fieldError('message') && <p className="mt-1 text-sm text-[#d5001c]">{fieldError('message')}</p>}
        </div>
        {error && !error.errors && <div className="sm:col-span-2"><Notice>{error.message}</Notice></div>}
        <div className="sm:col-span-2">
          <button className="btn btn-primary" disabled={busy}>{busy ? 'Sending…' : 'Send request'}</button>
        </div>
      </form>
    </div>
  )
}

function Field({ id, label, error, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">{label}</label>
      <input id={id} className="field" aria-invalid={!!error} {...props} />
      {error && <p className="mt-1 text-sm text-[#d5001c]">{error}</p>}
    </div>
  )
}
