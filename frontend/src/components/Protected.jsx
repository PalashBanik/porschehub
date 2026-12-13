import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { PageLoading, PageMessage } from './State'

export default function Protected({ children, admin = false }) {
  const { user, ready, isAdmin } = useAuth()
  const loc = useLocation()
  if (!ready) return <PageLoading />
  if (!user) return <Navigate to="/login" state={{ from: loc.pathname + loc.search }} replace />
  if (admin && !isAdmin) return <PageMessage title="Admins only" text="Your account does not have access to this area." to="/" action="Back to home" />
  return children
}
