import { useEffect, useRef, useState } from 'react'

/**
 * Vertical scrolling drives a horizontal track: the section is tall, the inner stage is
 * sticky, and the track slides left as you scroll. No scroll library needed.
 */
export default function HScroll({ children, className = '' }) {
  const outer = useRef(null)
  const track = useRef(null)
  const [height, setHeight] = useState(0)

  useEffect(() => {
    const measure = () => {
      const t = track.current
      if (!t) return
      const dist = Math.max(0, t.scrollWidth - window.innerWidth)
      setHeight(dist + window.innerHeight)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track.current)
    window.addEventListener('resize', measure)
    return () => { ro.disconnect(); window.removeEventListener('resize', measure) }
  }, [children])

  useEffect(() => {
    let raf = 0
    const update = () => {
      const o = outer.current
      const t = track.current
      if (!o || !t) return
      const dist = Math.max(0, t.scrollWidth - window.innerWidth)
      const total = o.offsetHeight - window.innerHeight
      const p = total > 0 ? Math.min(1, Math.max(0, -o.getBoundingClientRect().top / total)) : 0
      t.style.transform = `translate3d(${-p * dist}px,0,0)`
    }
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [height])

  return (
    <section ref={outer} style={{ height: height || undefined }} className={`relative ${className}`}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden pt-16">
        <div ref={track} className="flex w-max items-center gap-6 px-[5vw] will-change-transform">
          {children}
        </div>
      </div>
    </section>
  )
}
