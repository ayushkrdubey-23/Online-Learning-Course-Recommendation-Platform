import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { enrollmentService } from '../services/courseService.js'
import { Loader } from '../components/common/Loader.jsx'
import { EmptyState } from '../components/common/EmptyState.jsx'
import { ProgressBar } from '../components/common/ProgressBar.jsx'
import { Button } from '../components/common/Button.jsx'
import { Play, CheckCircle } from 'lucide-react'

export default function MyLearningPage() {
  const navigate = useNavigate()
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    try {
      setError('')
      const res = await enrollmentService.my()
      const payload = res.data?.data ?? res.data
      setEnrollments(Array.isArray(payload?.enrollments) ? payload.enrollments : [])
    } catch (err) {
      console.error('Failed to load enrollments:', err)
      setError(err.response?.data?.message || 'Unable to load your courses.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  if (loading) return <Loader message="Loading your courses..." />

  const inProgress = enrollments.filter((e) => e.status !== 'completed')
  const completed = enrollments.filter((e) => e.status === 'completed')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Learning</h1>
        <p className="text-gray-500">All your enrolled courses in one place.</p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
          <Button className="ml-3" variant="outline" onClick={load}>Retry</Button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
          <p className="text-xs text-gray-500 uppercase font-semibold">Total enrolled</p>
          <p className="text-2xl font-bold text-gray-900">{enrollments.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
          <p className="text-xs text-gray-500 uppercase font-semibold">In progress</p>
          <p className="text-2xl font-bold text-indigo-600">{inProgress.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
          <p className="text-xs text-gray-500 uppercase font-semibold">Completed</p>
          <p className="text-2xl font-bold text-green-600">{completed.length}</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-gray-900">Continue Learning</h3>
        {inProgress.length === 0 ? (
          <EmptyState title="No in-progress courses" description="Start a course to continue here." />
        ) : (
          <div className="space-y-3">
            {inProgress.map((e) => {
              const course = e.courseId
              if (!course) return null
              const progress = Number(e.progress ?? e.progressPercentage ?? 0)

              return (
                <div key={e._id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex items-center gap-4">
                  <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                    <img
                      src={course.thumbnailUrl || 'https://via.placeholder.com/120x120/4f46e5/ffffff?text=C'}
                      alt={course.title || 'Course'}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900">{course.title}</h4>
                    <p className="text-xs text-gray-500">{course.category}</p>
                    <ProgressBar value={progress} showLabel={false} className="h-2 mt-2" />
                    <p className="text-xs text-gray-500 mt-1">{Math.round(progress)}% completed</p>
                  </div>
                  <Button variant="ghost" onClick={() => navigate(`/learn/${course._id}`)}>
                    <Play className="w-4 h-4 mr-1" /> Continue
                  </Button>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-gray-900">Completed Courses</h3>
        {completed.length === 0 ? (
          <EmptyState title="No completed courses" description="Complete courses to see them here." />
        ) : (
          <div className="space-y-3">
            {completed.map((e) => {
              const course = e.courseId
              if (!course) return null

              return (
                <div key={e._id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-700">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900">{course.title}</h4>
                    <p className="text-xs text-gray-500">{course.category}</p>
                  </div>
                  <span className="text-xs font-medium text-green-600">Completed</span>
                  <Button variant="outline" onClick={() => navigate(`/learn/${course._id}`)}>
                    Review
                  </Button>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
