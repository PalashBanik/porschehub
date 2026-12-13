import { useEffect } from 'react'
import { useFetch } from '../lib/useFetch'
import { useAuth } from '../context/AuthContext'
import CarCard from '../components/CarCard'
import { PageLoading, PageMessage } from '../components/State'

export default function Favorites() {
  const { favIds } = useAuth()
  // Refetch whenever a heart is toggled so removed cars disappear
  const { data: cars, error, loading } = useFetch('/api/favorites', favIds.length)

  useEffect(() => { document.title = 'Favorites | PorscheHub' }, [])

  if (loading && !cars) return <PageLoading />
  if (error) return <PageMessage title="Could not load favorites" text={error.message} />
  if (!cars?.length) {
    return <PageMessage title="No favorites yet" text="Tap the heart on any model to save it here." to="/models" action="Browse models" />
  }
  return (
    <div className="px-[5vw] pb-10 pt-32">
      <h1 className="display t-xl">Your favorites</h1>
      <div className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
        {cars.map((c) => <CarCard key={c.id} car={c} />)}
      </div>
    </div>
  )
}
