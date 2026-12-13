export const money = (n) => '$' + Number(n).toLocaleString('en-US')
export const FUELS = [
  { key: 'PETROL', label: 'Petrol', blurb: 'Flat-sixes and V8s that you hear before you see.' },
  { key: 'HYBRID', label: 'Hybrid', blurb: 'Electric assistance for more response and more power.' },
  { key: 'ELECTRIC', label: 'Electric', blurb: 'Instant torque, near silence, fast charging.' },
]
export const fuelLabel = (k) => FUELS.find((f) => f.key === k)?.label ?? k
export const todayLocal = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)
