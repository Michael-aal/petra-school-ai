
/**
 * Application Routes Configuration
 */

import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import Loading from '@/components/common/Loading'
import ProtectedRoute from '@/components/common/ProtectedRoute'
import { UserRole } from '@/types'

// Auth Pages
const LandingPage = lazy(() => import('@/pages/Landing'))
const LoginPage = lazy(() => import('@/pages/auth/Login'))
const RegisterPage = lazy(() => import('@/pages/auth/Register'))
const ForgotPasswordPage = lazy(() => import('@/pages/auth/ForgotPassword'))
const ResetPasswordPage = lazy(() => import('@/pages/auth/ResetPassword'))

// Dashboards
const StudentDashboard = lazy(
  () => import('@/pages/dashboard/StudentDashboard')
)
const ParentDashboard = lazy(
  () => import('@/pages/dashboard/ParentDashboard')
)
const TeacherDashboard = lazy(
  () => import('@/pages/dashboard/TeacherDashboard')
)
const AdminDashboard = lazy(
  () => import('@/pages/dashboard/AdminDashboard')
)

// Shared Pages
const ChatPage = lazy(() => import('@/pages/Chat'))
const AssignmentsPage = lazy(() => import('@/pages/Assignments'))
const AnnouncementsPage = lazy(() => import('@/pages/Announcements'))
const EventsPage = lazy(() => import('@/pages/Events'))

// User Pages
const ProfilePage = lazy(() => import('@/pages/user/Profile'))
const SettingsPage = lazy(() => import('@/pages/user/Settings'))

const NotFoundPage = lazy(() => import('@/pages/NotFound'))

export function AppRoutes() {
  const { user, isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return <Loading fullScreen />
  }

  return (
    
    <Suspense fallback={<Loading fullScreen />}>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <LoginPage />
            )
          }
        />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route
          path="/reset-password/:token"
          element={<ResetPasswordPage />}
        />

        {/* Dashboard Redirect */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              {user?.role === 'ADMIN' ? (
                <Navigate to="/dashboard/admin" replace />
              ) : user?.role === 'TEACHER' ? (
                <Navigate to="/dashboard/teacher" replace />
              ) : user?.role === 'PARENT' ? (
                <Navigate to="/dashboard/parent" replace />
              ) : (
                <Navigate to="/dashboard/student" replace />
              )}
            </ProtectedRoute>
          }
        />

        {/* Dashboard Routes */}
        <Route
          path="/dashboard/student"
          element={
            <ProtectedRoute requiredRole={UserRole.STUDENT}>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/parent"
          element={
            <ProtectedRoute>
              <ParentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/teacher"
          element={
            <ProtectedRoute>
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Shared Protected Routes */}
        <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <ChatPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/assignments"
          element={
            <ProtectedRoute>
              <AssignmentsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/announcements"
          element={
            <ProtectedRoute>
              <AnnouncementsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/events"
          element={
            <ProtectedRoute>
              <EventsPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <SettingsPage />
            </ProtectedRoute>
          }
        />

        {/* 404 */}
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </Suspense>
  )
}
