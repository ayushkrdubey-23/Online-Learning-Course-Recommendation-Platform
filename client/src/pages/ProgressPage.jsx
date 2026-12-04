import { useEffect, useState } from 'react'
import { dashboardService } from '../services/dashboardService.js'
import { enrollmentService } from '../services/courseService.js'
import { learningService } from '../services/learningService.js'
import { Loader } from '../components/common/Loader.jsx'
import { EmptyState } from '../components/common/EmptyState.jsx'
import { ProgressChart } from '../components/progress/ProgressChart.jsx'
import { ProgressBar } from '../components/common/ProgressBar.jsx'
import { formatPercent, formatDuration } from '../utils/formatters.js'
import { Clock, BookOpen, Play, CheckCircle } from 'lucide-react'

export default function ProgressPage() {
  const [overview, setOverview] = useState(null)
  const [activity, setActivity] = useState([])
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    try {
      const [o, a, e] = await Promise.all([
        dashboardService.stats(),
        dashboardService.activity(),
        enrollmentService.my(),
      ])
      setOverview(o.data.overview)
      setActivity(a.data.weekly)
      setEnrollments(e.data.enrollments || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  if (loading) return <Loader message="Loading progress..." />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Learning Progress</h1>
        <p className="text-gray-500">Track your progress across all courses.</p>
      </div>

      {overview && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-md p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Learning hours</p>
                <p className="text-2xl font-bold text-gray-900">{overview.totalLearningHours}</p>
              </div>
              <Clock className="w-8 h-8 text-gray-200" />
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-md p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Lessons completed</p>
                <p className="text-2xl font-bold text-gray-900">{overview.completedLessons}</p>
              </div>
              <BookOpen className="w-8 h-8 text-gray-200" />
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-md p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold">Overall progress</p>
                <p className="text-2xl font-bold text-indigo-600">{formatPercent(overview.completedCourses > 0 ? 50 : 0)}</p>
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
          <h3 className="font-semibold text-gray-900 mb-4">Course-wise progress</h3>
          {enrollments.length === 0 ? (
            <EmptyState title="No courses" description="Enroll in courses to track progress." />
          ) : (
            <div className="space-y-4">
              {enrollments.map((e) => {
                const c = e.courseId
                return (
                  <div key={e._id} className="border-b border-gray-100 pb-3 last:border-0">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-800">{c.title}</span>
                      <span className="text-xs font-medium text-gray-600">{e.progress || 0}%</span>
                    </div>
                    <ProgressBar value={e.progress || 0} showLabel={false} className="h-2" />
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
