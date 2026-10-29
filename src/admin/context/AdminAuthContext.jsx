import { createContext, useContext, useState, useEffect } from 'react'
import { apiFetch, getAuthToken, setAuthToken } from '../api.js'

const AdminAuthContext = createContext(null)

export function AdminAuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function verifySession() {
      const token = getAuthToken()
      if (!token) {
        setLoading(false)
        return
      }

      try {
        const data = await apiFetch('/auth/me')
        setUser(data.user)
      } catch (err) {
        console.warn('Session expired or invalid, logging out')
        setAuthToken(null)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    verifySession()
  }, [])

  const login = async (username, password) => {
    const data = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    })

    setAuthToken(data.token)
    setUser(data.user)
    return data.user
  }

  const logout = () => {
    setAuthToken(null)
    setUser(null)
  }

  return (
    <AdminAuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  )
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext)
  if (!ctx) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider')
  }
  return ctx
}
