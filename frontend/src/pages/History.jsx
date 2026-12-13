import { useFetch } from '../lib/useFetch'
import HScroll from '../components/HScroll'
import { PageLoading, PageMessage } from '../components/State'

export default function History() {
  const { data: events, error, loading } = useFetch('/api/history')
  if (loading && !events) return <PageLoading />
  if (error) return <PageMessage title="Could not load the history" text={error.message} />

  return (
    <div>
      <HScroll>
        <div className="w-[min(86vw,34rem)] shrink-0 pr-8">
          <h1 className="display t-lg">From one roadster to a whole family</h1>
          <p className="mt-6 max-w-sm text-lg text-muted">Scroll sideways through the milestones, from the first car to the electric era.</p>
        </div>
        {(events || []).map((e, i) => (
          <article key={e.id} className="w-[min(78vw,24rem)] shrink-0" style={{ marginTop: i % 2 ? '14vh' : '-14vh' }}>
            <p className="display" style={{ fontSize: 'clamp(4rem, 10vw, 7.5rem)' }}>{e.year}</p>
            <div className="relative my-5 h-px w-[calc(100%+1.5rem)] bg-line">
              <span className="absolute -top-1.5 left-0 h-3.5 w-3.5 rounded-full bg-royal" />
            </div>
            <h2 className="display text-3xl">{e.title}</h2>
            <p className="mt-3 text-muted">{e.description}</p>
          </article>
        ))}
        <div className="w-[min(70vw,20rem)] shrink-0 pl-6">
          <p className="display t-md">And the road keeps going.</p>
        </div>
      </HScroll>
    </div>
  )
}
