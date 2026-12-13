import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useFetch } from '../lib/useFetch'
import { fuelLabel, money } from '../lib/format'
import CarImage from '../components/CarImage'
import { PageLoading, PageMessage } from '../components/State'
import { useCompare } from '../context/CompareContext'

const ROWS = [
  { label: 'Starting price', get: (c) => c.basePrice, fmt: money, best: 'min' },
  { label: 'Power', get: (c) => c.powerHp, fmt: (v) => `${v} hp`, best: 'max' },
  { label: 'Torque', get: (c) => c.torqueNm, fmt: (v) => `${v} Nm`, best: 'max' },
  { label: '0-100 km/h', get: (c) => c.zeroToHundred, fmt: (v) => `${v.toFixed(1)} s`, best: 'min' },
  { label: 'Top speed', get: (c) => c.topSpeedKmh, fmt: (v) => `${v} km/h`, best: 'max' },
  { label: 'Electric range', get: (c) => c.rangeKm, fmt: (v) => `${v} km`, best: 'max' },
  { label: 'Seats', get: (c) => c.seats, fmt: (v) => v },
  { label: 'Drivetrain', get: (c) => c.drivetrain, fmt: (v) => v },
  { label: 'Gearbox', get: (c) => c.transmission, fmt: (v) => v },
  { label: 'Fuel', get: (c) => c.fuelType, fmt: fuelLabel },
  { label: 'Body', get: (c) => c.bodyStyle, fmt: (v) => v },
]

function bestIndexes(row, cars) {
  if (!row.best) return []
  const vals = cars.map(row.get)
  const nums = vals.filter((v) => typeof v === 'number')
  if (nums.length < 2) return []
  const target = row.best === 'max' ? Math.max(...nums) : Math.min(...nums)
  if (nums.every((n) => n === target)) return []
  return vals.map((v, i) => (v === target ? i : -1)).filter((i) => i >= 0)
}

export default function Compare() {
  const [sp, setSp] = useSearchParams()
  const { set } = useCompare()
  const slugs = (sp.get('slugs') || '').split(',').map((s) => s.trim()).filter(Boolean).slice(0, 3)
  const { data: cars, error, loading } = useFetch(slugs.length >= 2 ? `/api/cars/compare?slugs=${slugs.join(',')}` : null)

  useEffect(() => { set(slugs) }, [sp]) // eslint-disable-line react-hooks/exhaustive-deps

  const remove = (slug) => {
    const next = slugs.filter((s) => s !== slug)
    setSp(next.length ? { slugs: next.join(',') } : {}, { replace: true })
  }

  if (slugs.length < 2) {
    return (
      <PageMessage
        title="Pick two or three models"
        text="Tick Compare on any model card, or open a model and add it to the comparison."
        to="/models"
        action="Choose models"
      />
    )
  }
  if (loading && !cars) return <PageLoading />
  if (error) return <PageMessage title="Could not compare these models" text={error.message} to="/models" action="Back to models" />

  return (
    <div className="px-[5vw] pb-10 pt-32">
      <h1 className="display t-xl">Side by side</h1>
      <p className="mt-4 text-muted">The best value in each row is highlighted.</p>

      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[40rem] border-collapse text-left">
          <thead>
            <tr>
              <th className="w-40 p-3" />
              {cars.map((c) => (
                <th key={c.id} className="p-3 align-bottom">
                  <CarImage car={c} className="w-full max-w-[16rem]" />
                  <Link to={`/models/${c.slug}`} className="display mt-3 block text-2xl hover:text-royal">{c.name}</Link>
                  <button onClick={() => remove(c.slug)} className="mt-1 text-sm font-medium text-muted hover:text-fg">Remove</button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => {
              const best = bestIndexes(row, cars)
              if (cars.every((c) => row.get(c) == null)) return null
              return (
                <tr key={row.label} className="border-t border-line">
                  <th scope="row" className="p-3 text-sm font-medium text-muted">{row.label}</th>
                  {cars.map((c, i) => {
                    const v = row.get(c)
                    return (
                      <td key={c.id} className="p-3 text-lg font-semibold">
                        {v == null ? <span className="text-muted">Not applicable</span> : <span className={best.includes(i) ? 'hl' : ''}>{row.fmt(v)}</span>}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
