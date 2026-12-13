import { useState } from 'react'
import CarVisual from './CarVisual'

const LOCAL_CAR_IMAGES = {
  '718-cayman-gts-4-0': '/cars/718-cayman-gts-4.jpg',
  '718-boxster-gts-4-0': '/cars/718-boxster-gts-4.jpg',
  '718-cayman-gt4-rs': '/cars/718-cayman-gt4-rs.jpg',
  '911-carrera': '/cars/911-carrera.jpg',
  '911-carrera-s': '/cars/911-carrera-s.jpg',
  '911-carrera-gts': '/cars/911-carrera-gts.jpg',
  '911-gt3': '/cars/911-gt3.jpg',
  '911-turbo-s': '/cars/911-turbo-s.jpg',
  'cayenne': '/cars/cayenne.jpg',
  'cayenne-e-hybrid': '/cars/cayenne-e-hybrid.jpg',
  'cayenne-turbo-e-hybrid': '/cars/cayenne-turbo-e-hybrid.jpg',
  'macan': '/cars/macan.jpg',
  'macan-4-electric': '/cars/macan-4-electric.jpg',
  'macan-turbo-electric': '/cars/macan-turbo-electric.jpg',
  'panamera': '/cars/panamera.jpg',
  'panamera-4-e-hybrid': '/cars/panamera-4-e-hybrid.jpg',
  'panamera-turbo-s-e-hybrid': '/cars/panamera-turbo-s-e-hybrid.jpg',
  'taycan': '/cars/taycan.jpg',
  'taycan-4s': '/cars/taycan-4s.jpg',
  'taycan-turbo-s': '/cars/taycan-turbo-s.jpg',
}

/** Shows the car's real image if set (or mapped locally), otherwise the illustrated placeholder. */
export default function CarImage({ car, color, className = '' }) {
  const [failed, setFailed] = useState(false)
  const src = car.imageUrl || LOCAL_CAR_IMAGES[car.slug]

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={car.name}
        onError={() => setFailed(true)}
        className={`rounded-2xl object-cover ${className}`}
        loading="lazy"
      />
    )
  }

  return (
    <CarVisual
      bodyStyle={car.bodyStyle}
      color={color || car.accentColor || '#C6FF3D'}
      title={car.name}
      className={className}
    />
  )
}