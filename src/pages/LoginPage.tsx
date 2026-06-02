import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { Input } from '../components/ui/Input.js'
import { AuthLayout } from '../components/layout/AuthLayout.js'
import { loginSchema, type LoginInput } from '../lib/schemas.js'
import { useLogin } from '../hooks/useAuth.js'


export function LoginPage() {
  const { mutate: login, isPending } = useLogin()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) })

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to your account to continue"
    >
      <form onSubmit={handleSubmit((data) => login(data))} className="flex flex-col gap-5">
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />

        <Input
          label="Password"
          placeholder="••••••••"
          autoComplete="current-password"
          showToggle
          error={errors.password?.message}
          {...register('password')}
        />

        <button type="submit" disabled={isPending} className="btn-primary mt-1">
          {isPending ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Signing in…
            </>
          ) : (
            'Sign in →'
          )}
        </button>
      </form>

      <p className="text-center text-slate-500 text-sm mt-6">
        No account?{' '}
        <Link to="/register" className="text-brand-400 hover:text-brand-300 transition-colors">
          Create one
        </Link>
      </p>
    </AuthLayout>
  )
}
