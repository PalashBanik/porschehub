import { useEffect, useRef, useState } from 'react'

/**
 * The homepage's one signature: a single line that winds down the page like a road and
 * draws itself as you scroll. Place inside a position:relative wrapper.
 */
export default function Ribbon() {
  const box = useRef(null)
  const path = useRef(null)
  const [size, setSize] = useState({ w: 0, h: 0 })

  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(() => setSize({ w: el.offsetWidth, h: el.offsetHeight }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const p = path.current
    if (!p || !size.w) return
    const len = p.getTotalLength()
    p.style.strokeDasharray = String(len)
    let raf = 0
    const update = () => {
      const r = box.current.getBoundingClientRect()
      const prog = Math.min(1, Math.max(0, (window.innerHeight * 0.7 - r.top) / r.height))
      p.style.strokeDashoffset = String(len * (1 - prog))
    }
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [size])

  const { w, h } = size
  const d = w
    ? `M ${0.9 * w} ${0.03 * h} C ${0.9 * w} ${0.13 * h}, ${0.08 * w} ${0.12 * h}, ${0.12 * w} ${0.24 * h} ` +
      `S ${0.94 * w} ${0.3 * h}, ${0.82 * w} ${0.44 * h} S ${0.06 * w} ${0.5 * h}, ${0.18 * w} ${0.66 * h} ` +
      `S ${0.95 * w} ${0.74 * h}, ${0.5 * w} ${0.98 * h}`
    : ''

  return (
    <div ref={box} className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      {w > 0 && (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="absolute inset-0">
          <path d={d} fill="none" stroke="var(--ribbon)" strokeOpacity="0.14" strokeWidth="6" strokeLinecap="round" />
          <path ref={path} d={d} fill="none" stroke="var(--ribbon)" strokeWidth="6" strokeLinecap="round" />
        </svg>
      )}
    </div>
  )
}
