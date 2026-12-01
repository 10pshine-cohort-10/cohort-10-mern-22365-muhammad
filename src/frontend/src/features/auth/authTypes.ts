export type AuthUser = {
  id: string
  name: string
  email: string
}

export type LoginCredentials = {
  email: string
  password: string
}

export type SignupCredentials = {
  name: string
  email: string
  password: string
}

export type StoredUser = AuthUser & {
  password: string
}
