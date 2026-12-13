import { Link, useNavigate } from 'react-router-dom'
import { useFetch } from '../lib/useFetch'
import { useAuth } from '../context/AuthContext'
import { PageLoading } from '../components/State'

export default function Account() {
  const { user, logout, isAdmin } = useAuth()
  const nav = useNavigate()
  const { data: drives, loading, error } = useFetch('/api/test-drives/mine')

  return (
    <div className="px-[5vw] pb-10 pt-32">
      <h1 className="display t-xl">Hello, {user.displayName.split(' ')[0]}</h1>
      <p className="mt-3 text-muted">{user.email}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/favorites" className="btn btn-ghost">Favorites</Link>
        {isAdmin && <Link to="/admin" className="btn btn-ghost">Admin dashboard</Link>}
        <button className="btn btn-ghost" onClick={() => { logout(); nav('/') }}>Log out</button>
      </div>

      <h2 className="display t-md mt-16">Your test-drive requests</h2>
      {loading && !drives ? <PageLoading /> : error ? (
        <p className="mt-4 text-[#d5001c]">{error.message}</p>
      ) : drives?.length ? (
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {drives.map((d) => (
            <li key={d.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div>
                <p className="display text-2xl">{d.carName}</p>
                <p className="text-sm text-muted">Preferred date {d.preferredDate}</p>
              </div>
              <span className="chip" aria-pressed={d.status !== 'PENDING'}>{d.status.charAt(0) + d.status.slice(1).toLowerCase()}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-muted">You have not requested a test drive yet. <Link to="/test-drive" className="font-semibold text-fg underline">Book one</Link>.</p>
      )}
    </div>
  )
}
