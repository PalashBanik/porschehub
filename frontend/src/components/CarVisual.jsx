import { useId } from 'react'

// Placeholder car illustrations (no photos needed). Replace by setting imageUrl on a car in the admin.
const SHAPES = {
  coupe: {
    body: 'M18 104 C18 94 30 90 52 87 L118 80 C138 58 172 42 218 42 C258 42 288 58 306 80 L362 86 C382 88 390 95 390 104 L390 112 L18 112 Z',
    glass: 'M136 78 C152 62 178 52 214 52 C246 52 268 62 284 78 Z',
    wheels: [104, 312],
  },
  suv: {
    body: 'M18 100 C18 90 30 86 50 84 L108 78 C124 52 150 36 200 34 L292 34 C322 36 342 58 354 80 L376 86 C390 89 392 96 392 104 L392 112 L18 112 Z',
    glass: 'M126 76 C140 56 160 44 200 44 L290 44 C312 46 326 60 336 76 Z',
    wheels: [104, 314],
  },
  sedan: {
    body: 'M14 104 C14 95 26 91 48 88 L112 82 C134 60 170 46 226 46 C268 46 298 62 322 82 L372 88 C388 90 394 96 394 104 L394 112 L14 112 Z',
    glass: 'M128 80 C148 64 182 55 224 55 C262 55 288 66 308 80 Z',
    wheels: [100, 316],
  },
}

function shapeFor(bodyStyle = '') {
  const b = bodyStyle.toLowerCase()
  if (b.includes('suv')) return SHAPES.suv
  if (b.includes('sedan')) return SHAPES.sedan
  return SHAPES.coupe
}

export default function CarVisual({ bodyStyle, color = '#C6FF3D', className = '', title }) {
  const id = useId().replace(/:/g, '')
  const s = shapeFor(bodyStyle)
  return (
    <svg viewBox="0 0 410 150" className={className} role="img" aria-label={title || 'Car illustration'}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.38" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.4" />
        </linearGradient>
        <radialGradient id={`${id}s`}>
          <stop offset="0" stopColor="#000" stopOpacity="0.5" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="205" cy="134" rx="185" ry="9" fill={`url(#${id}s)`} />
      <path d={s.body} fill={color} style={{ transition: 'fill 0.45s ease' }} />
      <path d={s.body} fill={`url(#${id}g)`} />
      <path d={s.glass} fill="#0a1411" opacity="0.88" />
      <path d={s.glass} fill="#fff" opacity="0.08" />
      {s.wheels.map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="112" r="25" fill="#0a0d0c" />
          <circle cx={cx} cy="112" r="14" fill="#2a3330" />
          <circle cx={cx} cy="112" r="5" fill="#8a9690" />
        </g>
      ))}
      <rect x="383" y="93" width="9" height="4" rx="2" fill="#fff" opacity="0.9" />
      <rect x="16" y="94" width="8" height="4" rx="2" fill="#ff3b30" opacity="0.9" />
    </svg>
  )
}
