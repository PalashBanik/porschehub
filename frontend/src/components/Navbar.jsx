import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import { useAuth } from '../context/AuthContext'

const LINKS = [
  ['/models', 'Models'],
  ['/configure', 'Configure'],
  ['/compare', 'Compare'],
  ['/history', 'History'],
  ['/test-drive', 'Test drive'],
]

export default function Navbar() {
  const { user, isAdmin, favIds, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  useEffect(() => setOpen(false), [loc.pathname])

  const linkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${isActive ? 'bg-lime text-[#120E07]' : 'hover:bg-surface-2'}`

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-bg/70 backdrop-blur-md">
        <div className="flex items-center justify-between px-[5vw] py-3">
          <Link to="/" className="display flex items-center gap-2 text-2xl" aria-label="PorscheHub home">
            <span className="h-4 w-4 rounded-full bg-lime ring-2 ring-royal" />
            PorscheHub
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {LINKS.map(([to, label]) => (
              <NavLink key={to} to={to} className={linkClass}>{label}</NavLink>
            ))}
            {isAdmin && <NavLink to="/admin" className={linkClass}>Admin</NavLink>}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            {user && (
              <Link to="/favorites" className="relative hidden h-10 items-center rounded-full border-[1.5px] border-line px-4 text-sm font-semibold hover:border-fg sm:flex">
                Favorites{favIds.length > 0 && <span className="ml-2 rounded-full bg-royal px-2 text-xs text-white">{favIds.length}</span>}
              </Link>
            )}
            {user ? (
              <Link to="/account" className="btn btn-ghost hidden !py-2 sm:inline-flex">{user.displayName.split(' ')[0]}</Link>
            ) : (
              <Link to="/login" className="btn btn-primary hidden !py-2 sm:inline-flex">Log in</Link>
            )}
            <button
              className="grid h-10 w-10 place-items-center rounded-full border-[1.5px] border-line lg:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 7h18M3 17h18" />}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen menu for small screens */}
      <div
        {...(open ? {} : { inert: '' })}
        className={`fixed inset-0 z-40 flex flex-col justify-center gap-1 bg-bg px-[5vw] pt-20 transition-transform duration-500 ease-out lg:hidden ${open ? 'translate-y-0' : '-translate-y-full'}`}
      >
        {LINKS.map(([to, label]) => (
          <Link key={to} to={to} className="display t-lg hover:text-royal">{label}</Link>
        ))}
        {isAdmin && <Link to="/admin" className="display t-lg hover:text-royal">Admin</Link>}
        <div className="mt-8 flex flex-wrap gap-3">
          {user ? (
            <>
              <Link to="/favorites" className="btn btn-ghost">Favorites</Link>
              <Link to="/account" className="btn btn-ghost">Account</Link>
              <button className="btn btn-ghost" onClick={logout}>Log out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-primary">Log in</Link>
              <Link to="/register" className="btn btn-ghost">Create account</Link>
            </>
          )}
        </div>
      </div>
    </>
  )
}