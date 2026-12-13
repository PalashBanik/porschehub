import { useState } from 'react'
import { api } from '../lib/api'
import { useFetch } from '../lib/useFetch'
import { money } from '../lib/format'
import { Notice, PageLoading } from '../components/State'

const TABS = [['overview', 'Overview'], ['cars', 'Cars'], ['drives', 'Test drives']]
const STATUSES = ['PENDING', 'CONTACTED', 'CLOSED']

export default function Admin() {
  const [tab, setTab] = useState('overview')
  return (
    <div className="px-[5vw] pb-10 pt-32">
      <h1 className="display t-xl">Admin</h1>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Admin sections">
        {TABS.map(([key, label]) => (
          <button key={key} className="chip" aria-pressed={tab === key} onClick={() => setTab(key)}>{label}</button>
        ))}
      </div>
      <div className="mt-10">
        {tab === 'overview' && <Overview />}
        {tab === 'cars' && <Cars />}
        {tab === 'drives' && <Drives />}
      </div>
    </div>
  )
}

function Overview() {
  const { data, error, loading } = useFetch('/api/admin/stats')
  if (loading) return <PageLoading />
  if (error) return <Notice>{error.message}</Notice>
  const items = [
    ['Cars in the line-up', data.cars],
    ['Registered users', data.users],
    ['Test-drive requests', data.testDrivesTotal],
    ['Waiting for a reply', data.testDrivesPending],
  ]
  return (
    <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([label, value]) => (
        <div key={label} className="rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-lg rounded-bl-lg bg-surface p-6">
          <dd className="display text-6xl">{value}</dd>
          <dt className="mt-2 text-sm text-muted">{label}</dt>
        </div>
      ))}
    </dl>
  )
}

/* ---------------- Cars ---------------- */
const TEXT_FIELDS = [
  ['name', 'Name', 'text'], ['slug', 'Slug (optional, built from name)', 'text'], ['series', 'Series', 'text'], ['variant', 'Variant', 'text'],
  ['modelYear', 'Model year', 'number'], ['bodyStyle', 'Body style (Coupe, SUV, Sedan...)', 'text'], ['basePrice', 'Base price (USD)', 'number'],
  ['powerHp', 'Power (hp)', 'number'], ['torqueNm', 'Torque (Nm)', 'number'], ['zeroToHundred', '0-100 km/h (seconds)', 'number'],
  ['topSpeedKmh', 'Top speed (km/h)', 'number'], ['drivetrain', 'Drivetrain (RWD, AWD)', 'text'], ['transmission', 'Transmission', 'text'],
  ['seats', 'Seats', 'number'], ['rangeKm', 'Electric range (km, optional)', 'number'], ['accentColor', 'Accent colour (#hex)', 'text'],
  ['imageUrl', 'Image URL (optional)', 'text'], ['tagline', 'Tagline', 'text'],
]
const NUMBERS = new Set(['modelYear', 'basePrice', 'powerHp', 'torqueNm', 'zeroToHundred', 'topSpeedKmh', 'seats', 'rangeKm'])
const OPTIONAL = new Set(['slug', 'rangeKm', 'accentColor', 'imageUrl', 'tagline', 'description'])
const EMPTY = { name: '', slug: '', series: '', variant: '', modelYear: 2025, fuelType: 'PETROL', bodyStyle: 'Coupe', basePrice: '', powerHp: '', torqueNm: '', zeroToHundred: '', topSpeedKmh: '', drivetrain: 'RWD', transmission: '', seats: 2, rangeKm: '', accentColor: '#C6FF3D', imageUrl: '', tagline: '', description: '', featured: false }

function toPayload(form) {
  const out = {}
  for (const [k, v] of Object.entries(form)) {
    if (k === 'featured' || k === 'fuelType') out[k] = v
    else if (NUMBERS.has(k)) out[k] = v === '' || v == null ? null : Number(v)
    else out[k] = OPTIONAL.has(k) && (v === '' || v == null) ? null : v
  }
  return out
}

function Cars() {
  const [tick, setTick] = useState(0)
  const { data: cars, error, loading } = useFetch('/api/cars', tick)
  const [editing, setEditing] = useState(null) // null | 'new' | car
  const [msg, setMsg] = useState(null)

  const remove = async (car) => {
    if (!window.confirm(`Delete ${car.name}? Favorites and test-drive requests for it are deleted too.`)) return
    try { await api.del(`/api/admin/cars/${car.id}`); setMsg(`${car.name} deleted.`); setTick((t) => t + 1) }
    catch (e) { setMsg(e.message) }
  }

  if (editing) {
    return (
      <CarForm
        car={editing === 'new' ? null : editing}
        onCancel={() => setEditing(null)}
        onSaved={(name) => { setEditing(null); setMsg(`${name} saved.`); setTick((t) => t + 1) }}
      />
    )
  }
  if (loading && !cars) return <PageLoading />
  if (error) return <Notice>{error.message}</Notice>

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-muted" aria-live="polite">{msg || `${cars.length} cars`}</p>
        <button className="btn btn-primary" onClick={() => setEditing('new')}>Add a car</button>
      </div>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[42rem] text-left text-sm">
          <thead className="text-muted">
            <tr><th className="p-3">Name</th><th className="p-3">Series</th><th className="p-3">Fuel</th><th className="p-3">Power</th><th className="p-3">Price</th><th className="p-3"><span className="sr-only">Actions</span></th></tr>
          </thead>
          <tbody>
            {cars.map((c) => (
              <tr key={c.id} className="border-t border-line">
                <td className="p-3 font-semibold">{c.name}</td>
                <td className="p-3">{c.series}</td>
                <td className="p-3">{c.fuelType}</td>
                <td className="p-3">{c.powerHp} hp</td>
                <td className="p-3">{money(c.basePrice)}</td>
                <td className="flex justify-end gap-2 p-3">
                  <button className="btn btn-ghost !px-4 !py-1.5" onClick={() => setEditing(c)}>Edit</button>
                  <button className="btn btn-danger !px-4 !py-1.5" onClick={() => remove(c)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function CarForm({ car, onCancel, onSaved }) {
  const [form, setForm] = useState(car ? { ...EMPTY, ...Object.fromEntries(Object.entries(car).map(([k, v]) => [k, v ?? ''])) } : EMPTY)
  const [error, setError] = useState(null)
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError(null)
    try {
      const payload = toPayload(form)
      if (car) await api.put(`/api/admin/cars/${car.id}`, payload)
      else await api.post('/api/admin/cars', payload)
      onSaved(form.name)
    } catch (err) {
      setError(err)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="max-w-4xl" noValidate>
      <h2 className="display t-md">{car ? `Edit ${car.name}` : 'Add a car'}</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {TEXT_FIELDS.map(([key, label, type]) => (
          <div key={key}>
            <label htmlFor={`f-${key}`} className="mb-1.5 block text-sm font-semibold">{label}</label>
            <input id={`f-${key}`} className="field" type={type} step={key === 'zeroToHundred' ? '0.1' : undefined} value={form[key] ?? ''} onChange={set(key)} aria-invalid={!!error?.errors?.[key]} />
            {error?.errors?.[key] && <p className="mt-1 text-sm text-[#d5001c]">{error.errors[key]}</p>}
          </div>
        ))}
        <div>
          <label htmlFor="f-fuelType" className="mb-1.5 block text-sm font-semibold">Fuel</label>
          <select id="f-fuelType" className="field" value={form.fuelType} onChange={set('fuelType')}>
            <option value="PETROL">Petrol</option><option value="HYBRID">Hybrid</option><option value="ELECTRIC">Electric</option>
          </select>
        </div>
        <label className="flex items-center gap-3 self-end pb-3 text-sm font-semibold">
          <input type="checkbox" className="h-5 w-5 accent-[var(--royal)]" checked={!!form.featured} onChange={set('featured')} />
          Show on the homepage line-up
        </label>
        <div className="sm:col-span-2">
          <label htmlFor="f-description" className="mb-1.5 block text-sm font-semibold">Description</label>
          <textarea id="f-description" rows={4} className="field" value={form.description ?? ''} onChange={set('description')} />
        </div>
      </div>
      {error && !error.errors && <div className="mt-5"><Notice>{error.message}</Notice></div>}
      {error?.errors && <div className="mt-5"><Notice>Some fields need fixing. They are marked above.</Notice></div>}
      <div className="mt-6 flex gap-3">
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save car'}</button>
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}

/* ---------------- Test drives ---------------- */
function Drives() {
  const [tick, setTick] = useState(0)
  const { data: drives, error, loading } = useFetch('/api/admin/test-drives', tick)
  const [msg, setMsg] = useState(null)

  const setStatus = async (id, status) => {
    try { await api.patch(`/api/admin/test-drives/${id}/status`, { status }); setMsg('Status updated.'); setTick((t) => t + 1) }
    catch (e) { setMsg(e.message) }
  }

  if (loading && !drives) return <PageLoading />
  if (error) return <Notice>{error.message}</Notice>
  if (!drives.length) return <p className="text-muted">No test-drive requests yet. They appear here when visitors send the form.</p>

  return (
    <div>
      <p className="text-muted" aria-live="polite">{msg || `${drives.length} requests`}</p>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[48rem] text-left text-sm">
          <thead className="text-muted">
            <tr><th className="p-3">Car</th><th className="p-3">Who</th><th className="p-3">Date</th><th className="p-3">Message</th><th className="p-3">Status</th></tr>
          </thead>
          <tbody>
            {drives.map((d) => (
              <tr key={d.id} className="border-t border-line align-top">
                <td className="p-3 font-semibold">{d.carName}</td>
                <td className="p-3">{d.fullName}<br /><a className="text-royal underline" href={`mailto:${d.email}`}>{d.email}</a>{d.phone && <><br />{d.phone}</>}</td>
                <td className="p-3">{d.preferredDate}</td>
                <td className="max-w-xs p-3 text-muted">{d.message || 'None'}</td>
                <td className="p-3">
                  <select className="field !w-auto !py-1.5" aria-label={`Status for request ${d.id}`} value={d.status} onChange={(e) => setStatus(d.id, e.target.value)}>
                    {STATUSES.map((s) => <option key={s} value={s}>{s.charAt(0) + s.slice(1).toLowerCase()}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
