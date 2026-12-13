import { Link, useLocation } from 'react-router-dom'
import { useCompare } from '../context/CompareContext'

export default function CompareBar() {
  const { slugs, toggle, clear } = useCompare()
  const loc = useLocation()
  if (slugs.length === 0 || loc.pathname === '/compare') return null
  return (
    <div className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
      <div className="flex max-w-full flex-wrap items-center gap-2 rounded-full border-[1.5px] border-line bg-surface/95 px-3 py-2 shadow-xl backdrop-blur">
        {slugs.map((s) => (
          <button key={s} onClick={() => toggle(s)} className="chip !py-1" title="Remove from comparison">{s.replace(/-/g, ' ')} ✕</button>
        ))}
        <button onClick={clear} className="px-2 text-sm text-muted hover:text-fg">Clear</button>
        {slugs.length >= 2 ? (
          <Link to={`/compare?slugs=${slugs.join(',')}`} className="btn btn-primary !py-2">Compare {slugs.length}</Link>
        ) : (
          <span className="px-2 text-sm text-muted">Pick one more</span>
        )}
      </div>
    </div>
  )
}
