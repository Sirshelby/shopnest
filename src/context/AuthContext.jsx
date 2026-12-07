import { createContext, useContext, useState } from 'react'
import * as db from '../lib/db'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => db.currentUser())

  const value = {
    user,
    signUp: async (data) => { const u = await db.signUp(data); setUser(u); return u },
    logIn: async (data) => { const u = await db.logIn(data); setUser(u); return u },
    logOut: () => { db.logOut(); setUser(null) },
  }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
