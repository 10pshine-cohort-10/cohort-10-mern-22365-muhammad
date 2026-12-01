import type {
  AuthUser,
  LoginCredentials,
  SignupCredentials,
  StoredUser,
} from './authTypes'

const USERS_KEY = 'notes_app_users'
const STORAGE_KEY = 'notes_app_auth'

const DEMO_USER: StoredUser = {
  id: 'user-1',
  name: 'Demo User',
  email: 'demo@notes.app',
  password: 'demo123',
}

export type AuthSession = {
  token: string
  user: AuthUser
}

function toAuthUser(user: StoredUser): AuthUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  }
}

function createSession(user: StoredUser): AuthSession {
  return {
    token: `local-token-${user.id}`,
    user: toAuthUser(user),
  }
}

function getUsers(): StoredUser[] {
  const raw = localStorage.getItem(USERS_KEY)
  if (!raw) {
    const seeded = [DEMO_USER]
    localStorage.setItem(USERS_KEY, JSON.stringify(seeded))
    return seeded
  }

  try {
    const parsed = JSON.parse(raw) as StoredUser[]
    if (!Array.isArray(parsed) || parsed.length === 0) {
      const seeded = [DEMO_USER]
      localStorage.setItem(USERS_KEY, JSON.stringify(seeded))
      return seeded
    }
    return parsed
  } catch {
    const seeded = [DEMO_USER]
    localStorage.setItem(USERS_KEY, JSON.stringify(seeded))
    return seeded
  }
}

function saveUsers(users: StoredUser[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function signupWithLocalAuth(
  credentials: SignupCredentials,
): AuthSession {
  const name = credentials.name.trim()
  const email = credentials.email.trim().toLowerCase()
  const password = credentials.password

  if (!name || !email || !password) {
    throw new Error('Name, email, and password are required')
  }

  const users = getUsers()
  const exists = users.some((user) => user.email === email)
  if (exists) {
    throw new Error('An account with this email already exists')
  }

  const newUser: StoredUser = {
    id: `user-${crypto.randomUUID()}`,
    name,
    email,
    password,
  }

  saveUsers([...users, newUser])
  return createSession(newUser)
}

export function loginWithLocalAuth(
  credentials: LoginCredentials,
): AuthSession {
  const email = credentials.email.trim().toLowerCase()
  const password = credentials.password
  const users = getUsers()
  const matched = users.find(
    (user) => user.email === email && user.password === password,
  )

  if (!matched) {
    throw new Error('Invalid email or password')
  }

  return createSession(matched)
}

export function getStoredSession(): AuthSession | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null

  try {
    return JSON.parse(raw) as AuthSession
  } catch {
    localStorage.removeItem(STORAGE_KEY)
    return null
  }
}

export function storeSession(session: AuthSession): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
}

export function clearSession(): void {
  localStorage.removeItem(STORAGE_KEY)
}
