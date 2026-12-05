import { createContext, useContext, useEffect, useState } from 'react'
import { authService } from '../services/authService.js'

const AuthContext = createContext(null)

// Supports both { user } and { data: { user } } API response structures.
const extractUser = (response) =>
  response?.data?.data?.user ?? response?.data?.user ?? null

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const restoreSession = async () => {
    try {
      const response = await authService.me()
      setUser(extractUser(response))
    } catch (error) {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    restoreSession()

    const handleExpired = () => {
      setUser(null)
    }

    window.addEventListener('auth-expired', handleExpired)

    return () => {
      window.removeEventListener('auth-expired', handleExpired)
    }
  }, [])

  const login = async (data) => {
    const response = await authService.login(data)
    const authenticatedUser = extractUser(response)

    if (!authenticatedUser) {
      throw new Error('Login succeeded, but the server did not return user details.')
    }

    setUser(authenticatedUser)
    return response
  }

  const register = async (data) => {
    const response = await authService.register(data)
    const registeredUser = extractUser(response)

    if (!registeredUser) {
      throw new Error('Registration succeeded, but the server did not return user details.')
    }

    setUser(registeredUser)
    return response
  }

  const logout = async () => {
    await authService.logout()
    setUser(null)
  }

  const updateUser = (updated) => {
    setUser((currentUser) =>
      currentUser ? { ...currentUser, ...updated } : currentUser
    )
  }

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    restoreSession,
    updateUser,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}

export default AuthContext
