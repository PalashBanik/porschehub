import { Link } from 'react-router-dom'
import CarImage from './CarImage'
import HeartButton from './HeartButton'
import { useCompare, MAX_COMPARE } from '../context/CompareContext'
import { money } from '../lib/format'

export default function CarCard({ car }) {
  const { slugs, toggle } = useCompare()
  const picked = slugs.includes(car.slug)
  const full = !picked && slugs.length >= MAX_COMPARE
  const accent = car.accentColor || '#C6FF3D'

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-xl rounded-bl-xl bg-surface">
      <Link to={`/models/${car.slug}`} className="block" aria-label={`${car.name}, view details`}>
        <div className="relative px-6 pt-10 pb-4" style={{ background: `radial-gradient(120% 90% at 75% 20%, ${accent}38, transparent 65%)` }}>
          <CarImage car={car} className="w-full transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-[1.03]" />
        </div>
        <div className="px-6 pb-4 pt-2">
          <h3 className="display text-3xl">{car.name}</h3>
          <p className="mt-2 text-sm text-muted">{car.tagline}</p>
        </div>
      </Link>
      <div className="mt-auto flex items-end justify-between gap-4 px-6 pb-5 pt-2 text-sm">
        <dl className="flex gap-5">
          <div><dt className="text-muted">Power</dt><dd className="font-semibold">{car.powerHp} hp</dd></div>
          <div><dt className="text-muted">0-100</dt><dd className="font-semibold">{car.zeroToHundred.toFixed(1)} s</dd></div>
          <div><dt className="text-muted">From</dt><dd className="font-semibold">{money(car.basePrice)}</dd></div>
        </dl>
      </div>
      <div className="flex items-center justify-between border-t border-line px-6 py-3">
        <label className={`flex cursor-pointer items-center gap-2 text-sm ${full ? 'opacity-40' : ''}`}>
          <input type="checkbox" checked={picked} disabled={full} onChange={() => toggle(car.slug)} className="h-4 w-4 accent-[var(--royal)]" />
          Compare
        </label>
      </div>
      <HeartButton carId={car.id} className="absolute right-4 top-4" />
    </article>
  )
}
