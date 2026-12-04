import { useAuth } from '../../hooks/useAuth.js'

export const ProtectedRoute = ({ children, allowedRoles = ['learner', 'instructor', 'admin'] }) => {
  const { user, loading, isAuthenticated } = useAuth()

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader message="Restoring session..." />
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  if (!user || !allowedRoles.includes(user.role)) {
    return null
  }

  return <>{children}</>
}
