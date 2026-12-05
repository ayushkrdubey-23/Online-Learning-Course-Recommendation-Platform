
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthLayout } from './components/layout/AuthLayout.jsx'
import { AppLayout } from './components/layout/AppLayout.jsx'
import { ProtectedRoute } from './components/common/ProtectedRoute.jsx'

import LandingPage from './pages/LandingPage.jsx'
import LoginPage from './pages/auth/LoginPage.jsx'
import RegisterPage from './pages/auth/RegisterPage.jsx'
import OnboardingPage from './pages/OnboardingPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import CoursesPage from './pages/CoursesPage.jsx'
import CourseDetailsPage from './pages/CourseDetailsPage.jsx'
import CoursePlayerPage from './pages/CoursePlayerPage.jsx'
import QuizPage from './pages/QuizPage.jsx'
import RecommendationsPage from './pages/RecommendationsPage.jsx'
import MyLearningPage from './pages/MyLearningPage.jsx'
import ProgressPage from './pages/ProgressPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import InstructorCoursesPage from './pages/InstructorCoursesPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:courseId" element={<CourseDetailsPage />} />
        <Route path="/learn/:courseId" element={<CoursePlayerPage />} />
        <Route path="/quiz/:quizId" element={<QuizPage />} />
        <Route path="/recommendations" element={<RecommendationsPage />} />
        <Route path="/my-learning" element={<MyLearningPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />

        <Route
          path="/instructor/courses"
          element={
            <ProtectedRoute allowedRoles={['instructor', 'admin']}>
              <InstructorCoursesPage />
            </ProtectedRoute>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
