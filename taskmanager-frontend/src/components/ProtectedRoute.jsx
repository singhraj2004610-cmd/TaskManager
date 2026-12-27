import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { getCurrentUser } from '../services/api'

function ProtectedRoute({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(null)

  useEffect(() => {
    async function verifyUser() {
      const token = localStorage.getItem('token')

      if (!token) {
        setIsAuthenticated(false)
        return
      }

      try {
        await getCurrentUser(token)
        setIsAuthenticated(true)
      } catch (error) {
        localStorage.removeItem('token')
        setIsAuthenticated(false)
      }
    }

    verifyUser()
  }, [])

  if (isAuthenticated === null) {
    return <p className="p-6 text-center">Verifying your session...</p>
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute