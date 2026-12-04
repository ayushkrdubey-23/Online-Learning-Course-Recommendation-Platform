import { createContext, useContext, useEffect, useState } from 'react'
import { authService } from '../services/authService.js'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const restoreSession = async () => {
    try {
      const res = await authService.me()
      setUser(res.data.user)
    } catch (err) {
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
    return () => window.removeEventListener('auth-expired', handleExpired)
  }, [])

  const login = async (data) => {
    const res = await authService.login(data)
    setUser(res.data.user)
    return res
  }

  const register = async (data) => {
    const res = await authService.register(data)
    setUser(res.data.user)
    return res
  }

  const logout = async () => {
    await authService.logout()
    setUser(null)
  }

  const updateUser = (updated) => setUser({ ...user, ...updated })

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

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export default AuthContext
