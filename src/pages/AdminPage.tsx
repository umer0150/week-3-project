import { useAllUsers } from "../hooks/useAuth.js"
import type { User } from "../types/index.js"

export function AdminPage() {
  const { data: users, isLoading, isError } = useAllUsers()

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-medium text-slate-100 mb-1">All users</h1>
        <p className="text-slate-500 text-sm">
          {users ? `${users.length} registered accounts` : 'Loading…'}
        </p>
      </div>

      {isLoading && (
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <span className="w-4 h-4 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
          Fetching users…
        </div>
      )}

      {isError && (
        <p className="text-red-400 text-sm">Failed to load users.</p>
      )}

      {users && (
        <div className="border border-slate-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/50">
                <th className="text-left px-4 py-3 text-xs text-slate-500 uppercase tracking-wide font-medium">Name</th>
                <th className="text-left px-4 py-3 text-xs text-slate-500 uppercase tracking-wide font-medium hidden sm:table-cell">Email</th>
                <th className="text-left px-4 py-3 text-xs text-slate-500 uppercase tracking-wide font-medium">Role</th>
                <th className="text-left px-4 py-3 text-xs text-slate-500 uppercase tracking-wide font-medium hidden md:table-cell">ID</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u: User) => (
                <tr key={u.id} className="border-b border-slate-800/50 last:border-0 hover:bg-slate-900/40 transition-colors">
                  <td className="px-4 py-3 text-slate-200">{u.name}</td>
                  <td className="px-4 py-3 text-slate-400 font-mono text-xs hidden sm:table-cell">{u.email}</td>
                  <td className="px-4 py-3">
                    {u.role === 'admin' ? (
                      <span className="text-xs bg-brand-600/20 text-brand-400 border border-brand-500/30 px-2 py-0.5 rounded font-mono">
                        admin
                      </span>
                    ) : (
                      <span className="text-xs text-slate-500 font-mono">user</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-slate-600 font-mono text-xs hidden md:table-cell truncate max-w-[120px]">
                    {u.id}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
