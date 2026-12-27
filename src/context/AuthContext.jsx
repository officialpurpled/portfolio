import { fetchProfile } from "@/services/api";
import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const restoreSession = async () => {
      try {
        const token = localStorage.getItem('authToken')
        if (!token) return

        const profile = await fetchProfile()

        setUser(profile)
      } catch (error) {
        console.log('context: ', error.message)

        // localStorage.removeItem('authToken')
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    restoreSession()
  }, [])

  return (
    <AuthContext.Provider value={{ user, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  )
}