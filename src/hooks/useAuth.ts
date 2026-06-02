import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useAuthStore } from '../store/authStore.js'
import type { LoginInput, RegisterInput } from '../lib/schemas.js'
import { authApi } from '../api/auth.js'
import {toast} from 'react-hot-toast'


function getErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    return err.response?.data?.message ?? 'Something went wrong'
  }
  return 'Something went wrong'
}

export function useRegister() {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (data: Omit<RegisterInput, 'confirmPassword'>) =>
      authApi.register(data),
    onSuccess: () => {
      toast.success('Account created! Please log in.')
      navigate('/login')
    },
    onError: (err) => {
      toast.error(getErrorMessage(err))
    },
  })
}

export function useLogin() {
  const setAuth   = useAuthStore((s) => s.setAuth)
  const navigate  = useNavigate()
  const qc        = useQueryClient()

  return useMutation({
    mutationFn: (data: LoginInput) => authApi.login(data),
    onSuccess: (res) => {
      setAuth(res.data.user, res.data.accessToken)
      qc.invalidateQueries({ queryKey: ['me'] })
      toast.success(`Welcome back, ${res.data.user.name}!`)
      navigate(res.data.user.role === 'admin' ? '/admin' : '/dashboard')
    },
    onError: (err) => {
      toast.error(getErrorMessage(err))
    },
  })
}

export function useLogout() {
  const logout   = useAuthStore((s) => s.logout)
  const navigate = useNavigate()
  const qc       = useQueryClient()

  return useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      logout()
      qc.clear()
      toast.success('Logged out successfully')
      navigate('/login')
    },
    onError: () => {
      // force logout client-side even if server call fails
      logout()
      qc.clear()
      navigate('/login')
    },
  })
}

export function useMe() {
  const user = useAuthStore((s) => s.user)

  return useQuery({
    queryKey: ['me'],
    queryFn:  () => authApi.me(),
    enabled:  !!user,
    staleTime: 1000 * 60 * 5,
  })
}

export function useAllUsers() {
  const user = useAuthStore((s) => s.user)

  return useQuery({
    queryKey: ['admin', 'users'],
    queryFn:  () => authApi.allUsers(),
    enabled:  user?.role === 'admin',
  })
}
