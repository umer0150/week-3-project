import type { ReactNode } from 'react'

interface Props {
  title:    string
  subtitle: string
  children: ReactNode
}

export function AuthLayout({ title, subtitle, children }: Props) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#818cf8 1px, transparent 1px),
                            linear-gradient(90deg, #818cf8 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
      {/* Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md animate-slide-up relative z-10">
        {/* Logo mark */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-mono font-medium text-sm">A</span>
          </div>
          <span className="text-slate-400 font-mono text-sm tracking-wider">AUTHAPP</span>
        </div>

        <div className="mb-6">
          <h1 className="text-2xl font-medium text-slate-100 mb-1">{title}</h1>
          <p className="text-sm text-slate-500">{subtitle}</p>
        </div>

        <div className="card">{children}</div>
      </div>
    </div>
  )
}
