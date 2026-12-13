/** Endless horizontal band of outlined type. Items are doubled so the loop is seamless. */
export default function Marquee({ items }) {
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden py-6" aria-hidden="true">
      <div className="marquee">
        {row.map((t, i) => (
          <span key={i} className="flex items-center">
            <span className="display px-8" style={{ fontSize: 'clamp(4rem, 12vw, 10rem)', WebkitTextStroke: '2px var(--fg)', color: 'transparent' }}>{t}</span>
            <span className="h-6 w-6 rounded-full bg-lime" />
          </span>
        ))}
      </div>
    </div>
  )
}
