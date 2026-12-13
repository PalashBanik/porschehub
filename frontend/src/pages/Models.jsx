import { useSearchParams } from 'react-router-dom'
import { useFetch } from '../lib/useFetch'
import { FUELS } from '../lib/format'
import CarCard from '../components/CarCard'
import { PageMessage } from '../components/State'

const SORTS = [
  ['', 'Featured order'],
  ['price_asc', 'Price, low to high'],
  ['price_desc', 'Price, high to low'],
  ['power_desc', 'Most powerful'],
  ['speed_asc', 'Quickest 0-100'],
]
const PRICES = [['', 'Any price'], ['100000', 'Up to $100,000'], ['150000', 'Up to $150,000'], ['250000', 'Up to $250,000']]
const POWERS = [['', 'Any power'], ['400', '400 hp and up'], ['500', '500 hp and up'], ['700', '700 hp and up']]

export default function Models() {
  const [sp, setSp] = useSearchParams()
  const set = (key, value) => {
    const next = new URLSearchParams(sp)
    if (value) next.set(key, value)
    else next.delete(key)
    setSp(next, { replace: true })
  }
  const { data: series } = useFetch('/api/cars/series')
  const { data: cars, error, loading } = useFetch(`/api/cars?${sp.toString()}`)

  const activeSeries = sp.get('series') || ''
  const activeFuel = sp.get('fuel') || ''
  const hasFilters = [...sp.keys()].length > 0

  if (error) return <PageMessage title="Could not load models" text={error.message} />

  return (
    <div className="px-[5vw] pb-10 pt-32">
      <h1 className="display t-xl">The line-up</h1>

      <div className="mt-10 space-y-5">
        <input
          type="search"
          className="field max-w-md"
          placeholder="Search by name, for example Turbo"
          aria-label="Search models"
          value={sp.get('q') || ''}
          onChange={(e) => set('q', e.target.value)}
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Series">
          <button className="chip" aria-pressed={!activeSeries} onClick={() => set('series', '')}>All series</button>
          {(series || []).map((s) => (
            <button key={s} className="chip" aria-pressed={activeSeries === s} onClick={() => set('series', activeSeries === s ? '' : s)}>{s}</button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Fuel type">
          {FUELS.map((f) => (
            <button key={f.key} className="chip" aria-pressed={activeFuel === f.key} onClick={() => set('fuel', activeFuel === f.key ? '' : f.key)}>{f.label}</button>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <select className="field !w-auto" aria-label="Maximum price" value={sp.get('maxPrice') || ''} onChange={(e) => set('maxPrice', e.target.value)}>
            {PRICES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
          <select className="field !w-auto" aria-label="Minimum power" value={sp.get('minPower') || ''} onChange={(e) => set('minPower', e.target.value)}>
            {POWERS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
          <select className="field !w-auto" aria-label="Sort order" value={sp.get('sort') || ''} onChange={(e) => set('sort', e.target.value)}>
            {SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
      </div>

      <p className="mt-8 text-sm text-muted" aria-live="polite">
        {loading && !cars ? 'Loading models…' : `${(cars || []).length} model${(cars || []).length === 1 ? '' : 's'}`}
      </p>

      {cars && cars.length === 0 ? (
        <div className="mt-10 rounded-2xl border-[1.5px] border-dashed border-line p-10 text-center">
          <p className="display t-md">No models match these filters.</p>
          <p className="mt-2 text-muted">Try a higher price limit or a different series.</p>
          {hasFilters && <button className="btn btn-primary mt-6" onClick={() => setSp({}, { replace: true })}>Clear filters</button>}
        </div>
      ) : (
        <div className="mt-6 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {(cars || []).map((car) => <CarCard key={car.id} car={car} />)}
        </div>
      )}
    </div>
  )
}
