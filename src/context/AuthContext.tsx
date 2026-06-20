/**
 * Authentication Context
 * Manages user authentication state and auth operations
 */

import React, { createContext, useContext, useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authAPI } from '@/services/api'
import { getLocalStorage, setLocalStorage, removeLocalStorage } from '@/utils'
import type { User, AuthState, LoginCredentials, RegisterData } from '@/types'

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => Promise<void>
  forgotPassword: (email: string) => Promise<void>
  resetPassword: (token: string, password: string, confirmPassword: string) => Promise<void>
  updateUserProfile: (user: User) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate()
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,
  })

  // Initialize auth state from localStorage
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const storedToken = getLocalStorage<string>('authToken')
        const storedUser = getLocalStorage<User>('user')

        if (storedToken && storedUser) {
          setState((prev) => ({
            ...prev,
            user: storedUser,
            token: storedToken,
            isAuthenticated: true,
            isLoading: false,
          }))

          // Verify token is still valid
          try {
            const currentUser = await authAPI.getCurrentUser()
            setState((prev) => ({
              ...prev,
              user: currentUser,
            }))
          } catch (error) {
            // Token invalid, clear auth
            removeLocalStorage('authToken')
            removeLocalStorage('user')
            setState((prev) => ({
              ...prev,
              user: null,
              token: null,
              isAuthenticated: false,
              error: 'Session expired. Please login again.',
            }))
          }
        } else {
          setState((prev) => ({
            ...prev,
            isLoading: false,
          }))
        }
      } catch (error) {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: error instanceof Error ? error.message : 'Authentication error',
        }))
      }
    }

    initializeAuth()
  }, [])

  const login = useCallback(async (credentials: LoginCredentials) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }))

    try {
      const response = await authAPI.login(credentials.email, credentials.password, credentials.role)

      const user = response.user as User
      const token = response.token as string

      setLocalStorage('authToken', token)
      setLocalStorage('user', user)
      setLocalStorage('refreshToken', response.refreshToken)

      setState({
        user,
        token,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      })

      navigate('/dashboard')
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed'
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }))
      throw error
    }
  }, [navigate])

  const register = useCallback(async (data: RegisterData) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }))

    try {
      await authAPI.register({
        name: data.name,
        email: data.email,
        password: data.password,
        role: data.role,
      })

      setState((prev) => ({
        ...prev,
        isLoading: false,
      }))

      navigate('/login', { state: { message: 'Registration successful. Please login.' } })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Registration failed'
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }))
      throw error
    }
  }, [navigate])

  const logout = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true }))

    try {
      await authAPI.logout()
    } catch (error) {
      // Continue with logout even if API call fails
      console.error('Logout API error:', error)
    } finally {
      removeLocalStorage('authToken')
      removeLocalStorage('refreshToken')
      removeLocalStorage('user')

      setState({
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      })

      navigate('/login')
    }
  }, [navigate])

  const forgotPassword = useCallback(async (email: string) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }))

    try {
      await authAPI.forgotPassword(email)
      setState((prev) => ({
        ...prev,
        isLoading: false,
      }))
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to send reset email'
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: errorMessage,
      }))
      throw error
    }
  }, [])

  const resetPassword = useCallback(
    async (token: string, password: string, confirmPassword: string) => {
      setState((prev) => ({ ...prev, isLoading: true, error: null }))

      try {
        await authAPI.resetPassword(token, password, confirmPassword)
        setState((prev) => ({
          ...prev,
          isLoading: false,
        }))
        navigate('/login', { state: { message: 'Password reset successful. Please login.' } })
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Password reset failed'
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: errorMessage,
        }))
        throw error
      }
    },
    [navigate]
  )

  const updateUserProfile = useCallback((user: User) => {
    setLocalStorage('user', user)
    setState((prev) => ({
      ...prev,
      user,
    }))
  }, [])

  const value: AuthContextType = {
    ...state,
    login,
    register,
    logout,
    forgotPassword,
    resetPassword,
    updateUserProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

/**
 * Hook to use auth context
 */
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
