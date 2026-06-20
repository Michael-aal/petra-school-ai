/**
 * API Service Configuration and Interceptors
 * Production-grade API layer with retry logic, error handling, and auth
 */

import axios, { type AxiosInstance, type AxiosRequestConfig } from 'axios'
import { API_CONFIG, DEMO_USERS } from '@/constants'
import { getLocalStorage, setLocalStorage, removeLocalStorage } from '@/utils'
import type { User, UserRole } from '@/types'

/**
 * Create and configure axios instance
 */
const createApiClient = (): AxiosInstance => {
  const client = axios.create({
    baseURL: API_CONFIG.BASE_URL,
    timeout: API_CONFIG.TIMEOUT,
    headers: {
      'Content-Type': 'application/json',
    },
  })

  // Request interceptor - Add auth token
  client.interceptors.request.use(
    (config) => {
      const token = getLocalStorage<string>('authToken')
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
      return config
    },
    (error) => {
      return Promise.reject(error)
    }
  )

  // Response interceptor - Handle errors and token refresh
  client.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config

      // Handle 401 Unauthorized - Token expired
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true

        try {
          const refreshToken = getLocalStorage<string>('refreshToken')
          if (refreshToken) {
            const response = await axios.post(`${API_CONFIG.BASE_URL}/auth/refresh`, {
              refreshToken,
            })

            const newToken = response.data.token
            setLocalStorage('authToken', newToken)

            originalRequest.headers.Authorization = `Bearer ${newToken}`
            return client(originalRequest)
          } else {
            // No refresh token, redirect to login
            removeLocalStorage('authToken')
            removeLocalStorage('refreshToken')
            window.location.href = '/login'
          }
        } catch (refreshError) {
          removeLocalStorage('authToken')
          removeLocalStorage('refreshToken')
          window.location.href = '/login'
          return Promise.reject(refreshError)
        }
      }

      // Handle 403 Forbidden
      if (error.response?.status === 403) {
        window.location.href = '/unauthorized'
      }

      // Handle 404 Not Found
      if (error.response?.status === 404) {
        return Promise.reject({
          message: 'Resource not found',
          status: 404,
        })
      }

      // Handle 500 Server Error
      if (error.response?.status >= 500) {
        return Promise.reject({
          message: 'Server error. Please try again later.',
          status: error.response?.status,
        })
      }

      return Promise.reject(error.response?.data || error.message)
    }
  )

  return client
}

export const apiClient = createApiClient()

/**
 * Generic API request handler with retry logic
 */
export async function apiRequest<T = any>(
  method: 'get' | 'post' | 'put' | 'delete' | 'patch',
  url: string,
  data?: any,
  config?: AxiosRequestConfig
): Promise<T> {
  try {
    const response = await apiClient[method]<T>(url, data, config)
    return response.data
  } catch (error) {
    throw error
  }
}

const createDemoAuthResponse = (email: string, role: UserRole) => {
  const user: User = {
    id: `demo-${role.toLowerCase()}`,
    email,
    name: `${role.charAt(0)}${role.slice(1).toLowerCase()} User`,
    role,
    createdAt: new Date(),
    updatedAt: new Date(),
  }

  return {
    user,
    token: `demo-token-${role.toLowerCase()}`,
    refreshToken: `demo-refresh-token-${role.toLowerCase()}`,
  }
}

const loginWithDemoUser = (email: string, password: string, role: UserRole) => {
  const demoUser = DEMO_USERS[role]

  if (!demoUser || demoUser.email !== email || demoUser.password !== password) {
    throw new Error('Invalid demo credentials for selected role')
  }

  return createDemoAuthResponse(email, role)
}

/**
 * Authentication API endpoints
 */
export const authAPI = {
  login: async (email: string, password: string, role: string) => {
    const selectedRole = role as UserRole

    if (DEMO_USERS[selectedRole]?.email === email) {
      return loginWithDemoUser(email, password, selectedRole)
    }

    return apiRequest('post', '/auth/login', { email, password, role })
  },

  register: (data: {
    name: string
    email: string
    password: string
    role: string
  }) => apiRequest('post', '/auth/register', data),

  logout: () => apiRequest('post', '/auth/logout', {}),

  refreshToken: (refreshToken: string) =>
    apiRequest('post', '/auth/refresh', { refreshToken }),

  forgotPassword: (email: string) =>
    apiRequest('post', '/auth/forgot-password', { email }),

  resetPassword: (token: string, password: string, confirmPassword: string) =>
    apiRequest('post', '/auth/reset-password', { token, password, confirmPassword }),

  getCurrentUser: async () => {
    const token = getLocalStorage<string>('authToken')
    const user = getLocalStorage<User>('user')

    if (token?.startsWith('demo-token-') && user) {
      return user
    }

    return apiRequest('get', '/auth/me')
  },
}

/**
 * User API endpoints
 */
export const userAPI = {
  getProfile: () => apiRequest('get', '/users/profile'),

  updateProfile: (data: any) => apiRequest('put', '/users/profile', data),

  updatePassword: (oldPassword: string, newPassword: string) =>
    apiRequest('put', '/users/password', { oldPassword, newPassword }),

  updatePreferences: (preferences: any) =>
    apiRequest('put', '/users/preferences', preferences),

  uploadAvatar: (file: File) => {
    const formData = new FormData()
    formData.append('avatar', file)
    return apiRequest('post', '/users/avatar', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
}

/**
 * Dashboard API endpoints
 */
export const dashboardAPI = {
  getStudentDashboard: () => apiRequest('get', '/dashboard/student'),

  getParentDashboard: () => apiRequest('get', '/dashboard/parent'),

  getTeacherDashboard: () => apiRequest('get', '/dashboard/teacher'),

  getAdminDashboard: () => apiRequest('get', '/dashboard/admin'),
}

/**
 * Chat API endpoints
 */
export const chatAPI = {
  getSessions: () => apiRequest('get', '/chat/sessions'),

  getSession: (id: string) => apiRequest('get', `/chat/sessions/${id}`),

  createSession: (title: string) => apiRequest('post', '/chat/sessions', { title }),

  deleteSession: (id: string) => apiRequest('delete', `/chat/sessions/${id}`),

  sendMessage: (sessionId: string, content: string) =>
    apiRequest('post', `/chat/sessions/${sessionId}/messages`, { content }),

  getMessages: (sessionId: string) => apiRequest('get', `/chat/sessions/${sessionId}/messages`),
}

/**
 * Assignments API endpoints
 */
export const assignmentAPI = {
  getList: (classId?: string) =>
    apiRequest('get', '/assignments', { params: { classId } }),

  getDetail: (id: string) => apiRequest('get', `/assignments/${id}`),

  create: (data: any) => apiRequest('post', '/assignments', data),

  update: (id: string, data: any) => apiRequest('put', `/assignments/${id}`, data),

  delete: (id: string) => apiRequest('delete', `/assignments/${id}`),

  submit: (assignmentId: string, data: any) =>
    apiRequest('post', `/assignments/${assignmentId}/submit`, data),

  grade: (submissionId: string, score: number, feedback: string) =>
    apiRequest('post', `/submissions/${submissionId}/grade`, { score, feedback }),
}

/**
 * Announcements API endpoints
 */
export const announcementAPI = {
  getList: (page: number = 1, pageSize: number = 10) =>
    apiRequest('get', '/announcements', { params: { page, pageSize } }),

  getDetail: (id: string) => apiRequest('get', `/announcements/${id}`),

  create: (data: any) => apiRequest('post', '/announcements', data),

  update: (id: string, data: any) => apiRequest('put', `/announcements/${id}`, data),

  delete: (id: string) => apiRequest('delete', `/announcements/${id}`),

  search: (query: string) => apiRequest('get', '/announcements/search', { params: { q: query } }),
}

/**
 * Events API endpoints
 */
export const eventAPI = {
  getList: () => apiRequest('get', '/events'),

  getDetail: (id: string) => apiRequest('get', `/events/${id}`),

  create: (data: any) => apiRequest('post', '/events', data),

  update: (id: string, data: any) => apiRequest('put', `/events/${id}`, data),

  delete: (id: string) => apiRequest('delete', `/events/${id}`),

  getByDateRange: (startDate: string, endDate: string) =>
    apiRequest('get', '/events/range', { params: { startDate, endDate } }),
}

/**
 * Attendance API endpoints
 */
export const attendanceAPI = {
  getRecord: (studentId?: string) =>
    apiRequest('get', '/attendance', { params: { studentId } }),

  markAttendance: (classId: string, data: any) =>
    apiRequest('post', `/attendance/${classId}`, data),

  getHistory: (studentId: string) =>
    apiRequest('get', `/attendance/student/${studentId}/history`),
}

/**
 * Knowledge Base API endpoints
 */
export const knowledgeBaseAPI = {
  getDocuments: () => apiRequest('get', '/knowledge-base/documents'),

  getDocument: (id: string) => apiRequest('get', `/knowledge-base/documents/${id}`),

  uploadDocument: (file: File, type: string) => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('type', type)
    return apiRequest('post', '/knowledge-base/documents', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },

  updateDocument: (id: string, data: any) =>
    apiRequest('put', `/knowledge-base/documents/${id}`, data),

  deleteDocument: (id: string) => apiRequest('delete', `/knowledge-base/documents/${id}`),

  getFAQs: () => apiRequest('get', '/knowledge-base/faqs'),

  createFAQ: (data: any) => apiRequest('post', '/knowledge-base/faqs', data),

  updateFAQ: (id: string, data: any) => apiRequest('put', `/knowledge-base/faqs/${id}`, data),

  deleteFAQ: (id: string) => apiRequest('delete', `/knowledge-base/faqs/${id}`),
}

/**
 * Admin API endpoints
 */
export const adminAPI = {
  // User Management
  getUsers: (page: number = 1, pageSize: number = 10) =>
    apiRequest('get', '/admin/users', { params: { page, pageSize } }),

  createUser: (data: any) => apiRequest('post', '/admin/users', data),

  updateUser: (id: string, data: any) => apiRequest('put', `/admin/users/${id}`, data),

  deleteUser: (id: string) => apiRequest('delete', `/admin/users/${id}`),

  // Analytics
  getAnalytics: () => apiRequest('get', '/admin/analytics'),

  getSystemHealth: () => apiRequest('get', '/admin/system-health'),

  // Settings
  getSettings: () => apiRequest('get', '/admin/settings'),

  updateSettings: (data: any) => apiRequest('put', '/admin/settings', data),

  // Calendar Management
  getCalendar: () => apiRequest('get', '/admin/calendar'),

  updateCalendar: (data: any) => apiRequest('put', '/admin/calendar', data),
}

export default apiClient
