import { Link } from 'react-router-dom'
import { useFetch } from '../lib/useFetch'
import { FUELS, money } from '../lib/format'
import CarImage from '../components/CarImage'
import Marquee from '../components/Marquee'
import HScroll from '../components/HScroll'
import Ribbon from '../components/Ribbon'

const SERIES = ['911', '718', 'Taycan', 'Cayenne', 'Macan', 'Panamera']

export default function Home() {
  const { data: cars } = useFetch('/api/cars')

  const list = cars || []
  const featured = list.filter((c) => c.featured).slice(0, 6)
  const countFor = (fuel) => list.filter((c) => c.fuelType === fuel).length

  return (
    <div className="relative">
      <Ribbon />

      {/* Hero */}
      <section className="relative z-10 flex min-h-[100svh] items-center overflow-hidden px-[5vw] pb-12 pt-28">
        <div className="blob -right-32 top-10 h-[34rem] w-[34rem] bg-royal opacity-30 blur-3xl" />
        <div className="blob -left-40 bottom-0 h-[28rem] w-[28rem] bg-lime opacity-20 blur-3xl" style={{ animationDelay: '-8s' }} />

        <div className="relative z-10 grid w-full items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <div>
            <h1
              className="display relative z-10"
              style={{ fontSize: 'clamp(3.2rem, 11vw, 10.5rem)' }}
            >
              <span className="word"><span style={{ '--d': '0.05s' }}>Built</span></span><br />
              <span className="word"><span style={{ '--d': '0.17s' }}>to be</span></span><br />
              <span className="word"><span style={{ '--d': '0.29s' }}>driven.</span></span>
            </h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed">
              {list.length > 0 ? `${list.length} Porsche models` : 'Every Porsche model'}, from the 718 to the Panamera.
              Compare the numbers, <span className="hl">explore the lineup</span>, and book a drive.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/models" className="btn btn-primary">Explore models</Link>
              <Link to="/test-drive" className="btn btn-ghost">Book a test drive</Link>
            </div>
          </div>

          <div className="drive relative z-0 flex items-center justify-center">
            <img
              src="/logo.png"
              alt="Porsche Crest"
              className="max-h-[22rem] w-auto object-contain sm:max-h-[28rem] lg:max-h-[34rem]"
            />
          </div>
        </div>
      </section>

      <div className="relative z-10 border-y border-line bg-bg/60 backdrop-blur-sm">
        <Marquee items={SERIES} />
      </div>

      {/* Line-up: vertical scroll drives a horizontal track */}
      {featured.length > 0 && (
        <HScroll className="z-10">
          <div className="w-[min(86vw,30rem)] shrink-0 pr-6">
            <h2 className="display t-lg">The line-up</h2>
            <p className="mt-6 max-w-sm text-lg text-muted">Keep scrolling. Each model is one click from its full specs.</p>
            <Link to="/models" className="btn btn-primary mt-8">See all {list.length} models</Link>
          </div>
          {featured.map((car) => (
            <Link
              key={car.id}
              to={`/models/${car.slug}`}
              style={{ '--a': car.accentColor || '#E2B857' }}
              className="group relative flex h-[min(68vh,34rem)] w-[min(84vw,40rem)] shrink-0 flex-col justify-between overflow-hidden rounded-tl-[4rem] rounded-br-[4rem] rounded-tr-2xl rounded-bl-2xl bg-surface p-8 transition-colors duration-500 hover:bg-[var(--a)] hover:text-[#120E07]"
            >
              <div>
                <h3 className="display t-md">{car.name}</h3>
                <p className="mt-2 max-w-xs text-sm opacity-70">{car.tagline}</p>
              </div>
              <CarImage car={car} className="my-2 max-h-60 w-full transition-transform duration-500 group-hover:scale-105" />
              <div className="flex items-end justify-between text-sm font-semibold">
                <span>{car.powerHp} hp, 0-100 in {car.zeroToHundred.toFixed(1)} s</span>
                <span>{money(car.basePrice)}</span>
              </div>
            </Link>
          ))}
        </HScroll>
      )}

      {/* Choose how it moves */}
      <section className="relative z-10 px-[5vw] py-24">
        <h2 className="display t-lg max-w-4xl">Choose how it moves.</h2>
        <ul className="mt-10 border-t border-line">
          {FUELS.map((f) => (
            <li key={f.key}>
              <Link
                to={`/models?fuel=${f.key}`}
                className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-line px-2 py-5 transition-colors duration-300 hover:bg-lime hover:text-[#120E07] sm:py-6"
              >
                <span className="display t-md">{f.label}</span>
                <span className="max-w-xs text-sm sm:text-right">
                  <strong>{countFor(f.key)} models.</strong> {f.blurb}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* History teaser */}
      <section className="relative z-10 px-[5vw] py-28">
        <p className="display t-editorial max-w-5xl">
          It started in 1948 with <span className="hl">one roadster</span>. Today the family runs from a lightweight
          mid-engine coupe to a four-door electric sedan.
        </p>
        <Link to="/history" className="btn btn-ghost mt-10">Read the history</Link>
      </section>

      {/* Closing call to action */}
      <section className="relative z-10 mx-[5vw] mt-10 overflow-hidden rounded-tl-[5rem] rounded-br-[5rem] rounded-tr-3xl rounded-bl-3xl bg-primary px-8 py-20 text-primary-fg sm:px-16">
        <div className="blob -right-20 -top-20 h-80 w-80 bg-royal opacity-70 blur-2xl" />
        <h2 className="display t-lg relative max-w-3xl">Numbers are one thing. Drive it.</h2>
        <p className="relative mt-5 max-w-md opacity-80">Choose a model and a date. We will pass your request to the team.</p>
        <Link to="/test-drive" className="btn relative mt-8 bg-royal text-white hover:bg-[#120E07]">Book a test drive</Link>
      </section>
    </div>
  )
}