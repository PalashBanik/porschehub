import { Link } from 'react-router-dom'

export function PageLoading() {
  return <div className="grid min-h-[60vh] place-items-center pt-24 text-muted" role="status">Loading…</div>
}

export function PageMessage({ title, text, to, action }) {
  return (
    <div className="grid min-h-[60vh] place-items-center px-[5vw] pt-24 text-center">
      <div>
        <h1 className="display t-lg">{title}</h1>
        {text && <p className="mx-auto mt-4 max-w-md text-muted">{text}</p>}
        {to && <Link to={to} className="btn btn-primary mt-8">{action}</Link>}
      </div>
    </div>
  )
}

export function Notice({ children, tone = 'error' }) {
  const color = tone === 'error' ? 'border-[#d5001c] text-[#d5001c]' : 'border-royal text-royal'
  return <div role="alert" className={`rounded-xl border-[1.5px] px-4 py-3 text-sm ${color}`}>{children}</div>
}
