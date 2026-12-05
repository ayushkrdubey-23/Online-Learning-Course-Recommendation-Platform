import { useCallback, useEffect, useState } from 'react'
import { dashboardService } from '../services/dashboardService.js'
import { enrollmentService } from '../services/courseService.js'
import { Loader } from '../components/common/Loader.jsx'
import { EmptyState } from '../components/common/EmptyState.jsx'
import { ProgressChart } from '../components/progress/ProgressChart.jsx'
import { ProgressBar } from '../components/common/ProgressBar.jsx'
import { formatPercent } from '../utils/formatters.js'
import { Clock, BookOpen, CheckCircle } from 'lucide-react'

export default function ProgressPage() {
  const [overview, setOverview] = useState(null)
  const [activity, setActivity] = useState([])
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    try {
      setError('')

      const [overviewResponse, activityResponse, enrollmentResponse] =
        await Promise.all([
          dashboardService.stats(),
          dashboardService.activity(),
          enrollmentService.my(),
        ])

      const overviewPayload =
        overviewResponse.data?.data ?? overviewResponse.data
      const activityPayload =
        activityResponse.data?.data ?? activityResponse.data
      const enrollmentPayload =
        enrollmentResponse.data?.data ?? enrollmentResponse.data

      setOverview(overviewPayload?.overview ?? null)
      setActivity(
        Array.isArray(activityPayload?.weekly) ? activityPayload.weekly : []
      )
      setEnrollments(
        Array.isArray(enrollmentPayload?.enrollments)
          ? enrollmentPayload.enrollments
          : []
      )
    } catch (err) {
      console.error('Failed to load learning progress:', err)
      setError(
        err.response?.data?.message || 'Unable to load learning progress.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  if (loading) return <Loader message="Loading progress..." />

  const overallProgress = Number(
    overview?.overallProgressPercentage ?? 0
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Learning Progress</h1>
        <p className="text-gray-500">
          Track your progress across all courses.
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
          <button
            type="button"
            onClick={load}
            className="ml-3 font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {overview && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-md p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">
                  Learning hours
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {overview.totalLearningHours ?? 0}
                </p>
              </div>
              <Clock className="w-8 h-8 text-gray-200" />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-md p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">
                  Lessons completed
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {overview.completedLessons ?? 0}
                  {overview.totalLessons != null && (
                    <span className="text-sm font-normal text-gray-500">
                      {' '}/ {overview.totalLessons}
                    </span>
                  )}
                </p>
              </div>
              <BookOpen className="w-8 h-8 text-gray-200" />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-md p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">
                  Overall progress
                </p>
                <p className="text-2xl font-bold text-indigo-600">
                  {formatPercent(overallProgress)}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-gray-200" />
            </div>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Weekly activity</h3>
          <ProgressChart data={activity} type="bar" />
        </div>

        <div className="card p-6">
          <h3 className="font-semibold text-gray-900 mb-4">
            Course-wise progress
          </h3>

          {enrollments.length === 0 ? (
            <EmptyState
              title="No courses"
              description="Enroll in courses to track progress."
            />
          ) : (
            <div className="space-y-4">
              {enrollments.map((enrollment) => {
                const course = enrollment.courseId
                if (!course) return null

                const progress = Math.min(
                  100,
                  Math.max(
                    0,
                    Number(
                      enrollment.progressPercentage ??
                      enrollment.progress ??
                      0
                    )
                  )
                )

                return (
                  <div
                    key={enrollment._id}
                    className="border-b border-gray-100 pb-3 last:border-0"
                  >
                    <div className="flex justify-between mb-1 gap-3">
                      <span className="text-sm font-medium text-gray-800">
                        {course.title}
                      </span>
                      <span className="text-xs font-medium text-gray-600 whitespace-nowrap">
                        {progress}%
                      </span>
                    </div>

                    <ProgressBar
                      value={progress}
                      showLabel={false}
                      className="h-2"
                    />

                    <p className="mt-1 text-xs text-gray-500">
                      {enrollment.completedLessons ?? 0} of{' '}
                      {enrollment.totalLessons ?? 0} lessons completed
                    </p>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
