import { Outlet, NavLink } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore.js'
import { useLogout } from '../../hooks/useAuth.js'

export function AppLayout() {
  const user        = useAuthStore((s) => s.user)
  const { mutate: logout, isPending } = useLogout()

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center gap-6">
          <div className="flex items-center gap-2 mr-4">
            <div className="w-6 h-6 bg-brand-600 rounded-md flex items-center justify-center">
              <span className="text-white font-mono font-medium text-xs">A</span>
            </div>
            <span className="text-slate-400 font-mono text-xs tracking-wider">AUTHAPP</span>
          </div>

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `text-sm transition-colors ${isActive ? 'text-slate-100' : 'text-slate-500 hover:text-slate-300'}`
            }
          >
            Dashboard
          </NavLink>

          {user?.role === 'admin' && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `text-sm transition-colors ${isActive ? 'text-slate-100' : 'text-slate-500 hover:text-slate-300'}`
              }
            >
              Admin
            </NavLink>
          )}

          <div className="ml-auto flex items-center gap-4">
            <span className="text-xs text-slate-500 font-mono hidden sm:block">
              {user?.email}
            </span>
            {user?.role === 'admin' && (
              <span className="text-xs bg-brand-600/20 text-brand-400 border border-brand-500/30 px-2 py-0.5 rounded font-mono">
                admin
              </span>
            )}
            <button
              onClick={() => logout()}
              disabled={isPending}
              className="btn-ghost text-xs font-mono"
            >
              {isPending ? '...' : 'logout →'}
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-10">
        <Outlet />
      </main>
    </div>
  )
}
