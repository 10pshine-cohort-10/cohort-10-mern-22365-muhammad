import { Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../features/auth/AuthContext'

export function AppLayout() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f8fafc_0%,#f0fdfa_40%,#f1f5f9_100%)]">
      <header className="border-b border-surface-200/80 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="font-display text-xl font-semibold tracking-tight text-surface-900">
              Notes
            </p>
            <p className="mt-0.5 text-sm text-surface-700/65">
              Welcome, {user?.name ?? 'User'}
            </p>
          </div>
          <button
            onClick={handleLogout}
            type="button"
            className="rounded-lg border border-surface-200 bg-white px-3.5 py-2 text-sm font-medium text-surface-800 transition hover:border-surface-700/30 hover:bg-surface-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/30"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <Outlet />
      </main>
    </div>
  )
}
