import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '@/providers/AuthProvider'
import DashboardLayout from '@/layouts/DashboardLayout'
import AuthLayout from '@/layouts/AuthLayout'

// Lazy load pages
import React, { lazy, Suspense } from 'react'

const LoginPage = lazy(() => import('@/pages/auth/Login'))
const DashboardPage = lazy(() => import('@/pages/dashboard/Overview'))
const EmployeesPage = lazy(() => import('@/pages/employees/List'))

// Loading component
const PageLoader = () => (
  <div className="min-h-screen bg-dark-surface flex items-center justify-center">
    <div className="text-slate-400">Loading...</div>
  </div>
)

// Protected Route wrapper
function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth()
  
  if (isLoading) {
    return <PageLoader />
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  
  return children
}

// Public Route wrapper (redirect if authenticated)
function PublicRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth()
  
  if (isLoading) {
    return <PageLoader />
  }
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }
  
  return children
}

export default function AppRouter() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={
          <PublicRoute>
            <AuthLayout>
              <LoginPage />
            </AuthLayout>
          </PublicRoute>
        } />
        
        {/* Protected routes */}
        <Route path="/dashboard/*" element={
          <ProtectedRoute>
            <DashboardLayout>
              <Routes>
                <Route index element={<DashboardPage />} />
                <Route path="overview" element={<DashboardPage />} />
              </Routes>
            </DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/employees/*" element={
          <ProtectedRoute>
            <DashboardLayout>
              <Routes>
                <Route index element={<EmployeesPage />} />
                <Route path="list" element={<EmployeesPage />} />
              </Routes>
            </DashboardLayout>
          </ProtectedRoute>
        } />
        
        {/* Default redirects */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Suspense>
  )
}
