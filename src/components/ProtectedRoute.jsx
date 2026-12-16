import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { isAdmin } from '../lib/db'
import NotFound from '../pages/NotFound'

export default function ProtectedRoute({ children, admin = false }) {
  const { user } = useAuth()
  const location = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (admin && !isAdmin(user)) return <NotFound />
  return children
}
