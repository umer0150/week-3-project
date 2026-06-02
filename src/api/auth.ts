import type { LoginInput, RegisterInput } from "../lib/schemas.js"
import type { AuthResponse, User } from "../types/index.js"
import { api } from "./axios.js"


export const authApi = {
  login: async (data: LoginInput): Promise<AuthResponse> => {
    const res = await api.post<AuthResponse>('/auth/login', data)
    return res.data
  },

  register: async (data: Omit<RegisterInput, 'confirmPassword'>) => {
    const res = await api.post('/auth/register', data)
    return res.data
  },

  logout: async () => {
    const res = await api.post('/auth/logout')
    return res.data
  },

  me: async (): Promise<User> => {
    const res = await api.get<{ success: boolean; user: User }>('/auth/me')
    return res.data.user
  },

  allUsers: async (): Promise<User[]> => {
    const res = await api.get<{ success: boolean; data: User[] }>('/admin/users')
    return res.data.data
  },
}
