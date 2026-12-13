import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { api } from '../lib/api'
import { useFetch } from '../lib/useFetch'
import { money } from '../lib/format'
import CarImage from '../components/CarImage'
import { PageLoading, PageMessage } from '../components/State'

export default function Configurator() {
  const [sp, setSp] = useSearchParams()
  const nav = useNavigate()
  const { data: cars, error } = useFetch('/api/cars')
  const { data: options } = useFetch('/api/config-options')
  const [sel, setSel] = useState({ WHEELS: null, INTERIOR: null })
  const [estimate, setEstimate] = useState(null)

  const car = useMemo(() => {
    if (!cars?.length) return null
    return cars.find((c) => c.slug === sp.get('car')) || cars.find((c) => c.slug === '911-carrera-s') || cars[0]
  }, [cars, sp])

  const groups = useMemo(() => {
    const g = { COLOR: [], WHEELS: [], INTERIOR: [] }
    ;(options || []).forEach((o) => g[o.type]?.push(o))
    return g
  }, [options])

  const defaultColor = groups.COLOR[0] || null

  // Default to the first (cheapest) option in each group
  useEffect(() => {
    if (!options) return
    setSel((s) => ({
      WHEELS: s.WHEELS ?? groups.WHEELS[0]?.id ?? null,
      INTERIOR: s.INTERIOR ?? groups.INTERIOR[0]?.id ?? null,
    }))
  }, [options, groups])

  // Ask the backend to price the build whenever the choice changes
  useEffect(() => {
    if (!car || !sel.WHEELS || !sel.INTERIOR) return
    let alive = true
    api
      .post('/api/configurator/estimate', {
        carId: car.id,
        colorId: defaultColor?.id ?? null,
        wheelsId: sel.WHEELS,
        interiorId: sel.INTERIOR,
      })
      .then((r) => alive && setEstimate(r))
      .catch(() => alive && setEstimate(null))
    return () => { alive = false }
  }, [car?.id, defaultColor?.id, sel.WHEELS, sel.INTERIOR]) // eslint-disable-line react-hooks/exhaustive-deps

  const visibleLines = useMemo(() => {
    if (!estimate?.lines) return []
    return estimate.lines.filter(
      (l) => !l.label.toLowerCase().startsWith('paint') && l.label !== defaultColor?.name
    )
  }, [estimate, defaultColor])

  if (error) return <PageMessage title="Could not load the configurator" text={error.message} />
  if (!car || !options) return <PageLoading />

  const pick = (type, id) => setSel((s) => ({ ...s, [type]: id }))
  const note = estimate ? `My build: ${visibleLines.map((l) => l.label).join('; ')}. Estimated total ${money(estimate.total)}.` : ''

  return (
    <div className="px-[5vw] pb-10 pt-32">
      <h1 className="display t-xl">Build yours</h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative overflow-hidden rounded-tl-[4rem] rounded-br-[4rem] rounded-tr-2xl rounded-bl-2xl bg-surface p-6 sm:p-10">
            <div className="blob left-1/2 top-1/2 h-4/5 w-4/5 -translate-x-1/2 -translate-y-1/2 bg-surface-2" />
            <CarImage car={car} className="relative w-full" />
          </div>
          <p className="mt-4 text-sm text-muted">Choose your wheels and interior to calculate your estimated build price.</p>
        </div>

        <div className="space-y-10">
          <div>
            <label htmlFor="car" className="mb-2 block text-sm font-semibold">Model</label>
            <select id="car" className="field" value={car.slug} onChange={(e) => setSp({ car: e.target.value }, { replace: true })}>
              {cars.map((c) => <option key={c.id} value={c.slug}>{c.name} ({money(c.basePrice)})</option>)}
            </select>
          </div>

          <fieldset>
            <legend className="mb-3 text-sm font-semibold">Wheels</legend>
            <div className="flex flex-wrap gap-2">
              {groups.WHEELS.map((o) => (
                <button key={o.id} className="chip" aria-pressed={sel.WHEELS === o.id} onClick={() => pick('WHEELS', o.id)}>
                  {o.name} {o.priceDelta ? `(+${money(o.priceDelta)})` : '(included)'}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-3 text-sm font-semibold">Interior</legend>
            <div className="flex flex-wrap gap-2">
              {groups.INTERIOR.map((o) => (
                <button key={o.id} className="chip flex items-center gap-2" aria-pressed={sel.INTERIOR === o.id} onClick={() => pick('INTERIOR', o.id)}>
                  <span className="h-3.5 w-3.5 rounded-full border border-line" style={{ background: o.swatch }} />
                  {o.name} {o.priceDelta ? `(+${money(o.priceDelta)})` : '(included)'}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="rounded-2xl bg-primary p-6 text-primary-fg" aria-live="polite">
            <h2 className="display text-2xl">Your estimate</h2>
            {estimate ? (
              <>
                <ul className="mt-4 space-y-2 text-sm">
                  <li className="flex justify-between"><span>{estimate.carName}</span><span>{money(estimate.basePrice)}</span></li>
                  {visibleLines.map((l) => (
                    <li key={l.label} className="flex justify-between"><span>{l.label}</span><span>{l.price ? `+${money(l.price)}` : 'Included'}</span></li>
                  ))}
                </ul>
                <p className="display mt-5 border-t border-current/20 pt-4 text-4xl">{money(estimate.total)}</p>
              </>
            ) : (
              <p className="mt-4 text-sm opacity-80">Calculating…</p>
            )}
            <p className="mt-3 text-xs opacity-70">Estimate only. Demo prices, not an official quote.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button className="btn bg-royal text-white hover:bg-[#120E07]" onClick={() => nav(`/test-drive?car=${car.slug}`, { state: { note } })}>
                Book a test drive for this build
              </button>
              <Link to={`/models/${car.slug}`} className="btn border-current/40">View specs</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}