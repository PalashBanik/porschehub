import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function HeartButton({ carId, className = '' }) {
  const { user, favIds, toggleFav } = useAuth()
  const nav = useNavigate()
  const loc = useLocation()
  const active = favIds.includes(carId)

  const onClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!user) return nav('/login', { state: { from: loc.pathname + loc.search } })
    toggleFav(carId)
  }

  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      aria-label={active ? 'Remove from favorites' : 'Add to favorites'}
      className={`grid h-10 w-10 place-items-center rounded-full bg-bg/80 backdrop-blur transition hover:scale-110 ${className}`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="2" strokeLinejoin="round"
        fill={active ? 'var(--royal)' : 'none'} stroke={active ? 'var(--royal)' : 'currentColor'}>
        <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2 0 3.7 1 5.6 3.2C13.900 6 15.600 5 17.600 5 21 5 23.100 8.400 21.600 11.800 19.500 16.400 12 21 12 21z" />
      </svg>
    </button>
  )
}
