import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  clearSession,
  getStoredSession,
  loginWithLocalAuth,
  signupWithLocalAuth,
  storeSession,
} from './authService'
import type {
  AuthUser,
  LoginCredentials,
  SignupCredentials,
} from './authTypes'

type AuthContextValue = {
  user: AuthUser | null
  isAuthenticated: boolean
  login: (credentials: LoginCredentials) => void
  signup: (credentials: SignupCredentials) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const session = getStoredSession()
    return session?.user ?? null
  })

  const login = useCallback((credentials: LoginCredentials) => {
    const session = loginWithLocalAuth(credentials)
    storeSession(session)
    setUser(session.user)
  }, [])

  const signup = useCallback((credentials: SignupCredentials) => {
    const session = signupWithLocalAuth(credentials)
    storeSession(session)
    setUser(session.user)
  }, [])

  const logout = useCallback(() => {
    clearSession()
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      signup,
      logout,
    }),
    [login, logout, signup, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }

  return context
}
