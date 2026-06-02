export interface User {
  id: string
  name: string
  email: string
  role: 'user' | 'admin'
}

export interface AuthResponse {
  success: boolean
  data: {
    accessToken: string
    user: User
  }
}

export interface ApiError {
  success: false
  message: string
}
