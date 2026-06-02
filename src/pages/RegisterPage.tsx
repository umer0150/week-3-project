import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link } from 'react-router-dom'
import { useRegister } from '../hooks/useAuth.js'
import { registerSchema, type RegisterInput } from '../lib/schemas.js'
import { AuthLayout } from '../components/layout/AuthLayout.js'
import { Input } from '../components/ui/Input.js'


export function RegisterPage() {
  const { mutate: register, isPending } = useRegister()

  const {
    register: field,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({ resolver: zodResolver(registerSchema) })

  const onSubmit = (data: RegisterInput) => {
    const { confirmPassword: _, ...payload } = data
    register(payload)
  }

  return (
    <AuthLayout
      title="Create account"
      subtitle="Get started — it only takes a minute"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <Input
          label="Full name"
          type="text"
          placeholder="Jane Doe"
          autoComplete="name"
          error={errors.name?.message}
          {...field('name')}
        />

        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email?.message}
          {...field('email')}
        />

        <Input
          label="Password"
          placeholder="Min 8 chars, upper, lower, number"
          autoComplete="new-password"
          showToggle
          error={errors.password?.message}
          {...field('password')}
        />

        <Input
          label="Confirm password"
          placeholder="Repeat password"
          autoComplete="new-password"
          showToggle
          error={errors.confirmPassword?.message}
          {...field('confirmPassword')}
        />

        <button type="submit" disabled={isPending} className="btn-primary mt-1">
          {isPending ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Creating account…
            </>
          ) : (
            'Create account →'
          )}
        </button>
      </form>

      <p className="text-center text-slate-500 text-sm mt-6">
        Already have an account?{' '}
        <Link to="/login" className="text-brand-400 hover:text-brand-300 transition-colors">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  )
}
