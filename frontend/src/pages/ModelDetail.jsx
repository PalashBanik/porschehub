import { Link, useParams } from 'react-router-dom'
import { useFetch } from '../lib/useFetch'
import { fuelLabel, money } from '../lib/format'
import CarImage from '../components/CarImage'
import CarCard from '../components/CarCard'
import HeartButton from '../components/HeartButton'
import { PageLoading, PageMessage } from '../components/State'
import { useCompare, MAX_COMPARE } from '../context/CompareContext'

export default function ModelDetail() {
  const { slug } = useParams()
  const { data: car, error, loading } = useFetch(`/api/cars/${slug}`)
  const { data: sameSeries } = useFetch(car ? `/api/cars?series=${encodeURIComponent(car.series)}` : null)
  const { slugs, toggle } = useCompare()

  if (loading) return <PageLoading />
  if (error?.status === 404) return <PageMessage title="Model not found" text="That model is not in the line-up." to="/models" action="See all models" />
  if (error) return <PageMessage title="Could not load this model" text={error.message} />

  const accent = car.accentColor || '#C6FF3D'
  const picked = slugs.includes(car.slug)
  const specs = [
    ['Power', `${car.powerHp} hp`],
    ['Torque', `${car.torqueNm} Nm`],
    ['0-100 km/h', `${car.zeroToHundred.toFixed(1)} s`],
    ['Top speed', `${car.topSpeedKmh} km/h`],
    ['Drivetrain', car.drivetrain],
    ['Gearbox', car.transmission],
    ['Fuel', fuelLabel(car.fuelType)],
    ['Body', car.bodyStyle],
    ['Seats', car.seats],
    ...(car.rangeKm ? [['Electric range', `${car.rangeKm} km`]] : []),
    ['Model year', car.modelYear],
  ]
  const related = (sameSeries || []).filter((c) => c.id !== car.id).slice(0, 3)

  return (
    <div className="pb-10 pt-28">
      <section className="relative overflow-hidden px-[5vw] pb-10">
        <div className="blob -right-24 top-0 h-[30rem] w-[30rem] opacity-30 blur-3xl" style={{ background: accent }} />
        <Link to="/models" className="relative text-sm font-semibold text-muted hover:text-fg">Back to models</Link>
        <h1 className="display t-xl relative mt-4">{car.name}</h1>
        <p className="relative mt-4 max-w-xl text-xl text-muted">{car.tagline}</p>
        <div className="relative mx-auto mt-6 max-w-5xl">
          <CarImage car={car} className="w-full" />
        </div>
      </section>

      <section className="grid gap-12 px-[5vw] py-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <p className="text-lg leading-relaxed">{car.description}</p>
          <p className="display t-lg mt-8">{money(car.basePrice)}</p>
          <p className="text-sm text-muted">Starting price, demo figure.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to={`/configure?car=${car.slug}`} className="btn btn-primary">Configure this car</Link>
            <Link to={`/test-drive?car=${car.slug}`} className="btn btn-ghost">Book a test drive</Link>
            <button className="btn btn-ghost" aria-pressed={picked} disabled={!picked && slugs.length >= MAX_COMPARE} onClick={() => toggle(car.slug)}>
              {picked ? 'Remove from comparison' : 'Add to comparison'}
            </button>
            <HeartButton carId={car.id} className="border-[1.5px] border-line" />
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3">
          {specs.map(([label, value]) => (
            <div key={label} className="border-t border-line pt-3">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="display mt-1 text-2xl">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {related.length > 0 && (
        <section className="px-[5vw] py-12">
          <h2 className="display t-lg">More from the {car.series} family</h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
            {related.map((c) => <CarCard key={c.id} car={c} />)}
          </div>
        </section>
      )}
    </div>
  )
}
