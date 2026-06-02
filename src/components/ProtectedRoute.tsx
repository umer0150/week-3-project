import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '../store/authStore.js'

interface Props {
  requiredRole?: 'admin' | 'user'
}

export function ProtectedRoute({ requiredRole }: Props) {
  const user       = useAuthStore((s) => s.user)
  const hydrated   = useAuthStore((s) => s.isHydrated)

  if (!hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner />
      </div>
    )
  }

  if (!user) return <Navigate to="/login" replace />

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/dashboard" replace />
  }

  return <Outlet />
}

function Spinner() {
  return (
    <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
  )
}
