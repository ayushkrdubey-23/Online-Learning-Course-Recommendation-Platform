import { useEffect, useState } from 'react'
import { enrollmentService } from '../services/courseService.js'
import { courseService } from '../services/courseService.js'
import { Loader } from '../components/common/Loader.jsx'
import { EmptyState } from '../components/common/EmptyState.jsx'
import { ProgressBar } from '../components/common/ProgressBar.jsx'
import { formatDuration } from '../utils/formatters.js'
import { Play, BookOpen, Clock, CheckCircle } from 'lucide-react'

export default function MyLearningPage() {
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)

  const load = async () => {
    try {
      const res = await enrollmentService.my()
      setEnrollments(res.data.enrollments || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  if (loading) return <Loader message="Loading your courses..." />

  const inProgress = enrollments.filter((e) => e.status === 'enrolled')
  const completed = enrollments.filter((e) => e.status === 'completed')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Learning</h1>
        <p className="text-gray-500">All your enrolled courses in one place.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-md p-4">
          <p className="text-xs text-gray-500 uppercase font-semibold">Total enrolled</p>
          <p className="text-2xl font-bold text-gray-900">{enrollments.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-md p-4">
          <p className="text-xs text-gray-500 uppercase font-semibold">In progress</p>
          <p className="text-2xl font-bold text-indigo-600">{inProgress.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-md p-4">
          <p className="text-xs text-gray-500 uppercase font-semibold">Completed</p>
          <p className="text-2xl font-bold text-green-600">{completed.length}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-gray-900">Continue Learning</h3>
        </div>
        {inProgress.length === 0 ? (
          <EmptyState title="No in-progress courses" description="Start a course to continue here." />
        ) : (
          <div className="space-y-3">
            {inProgress.map((e) => {
              const c = e.courseId
              return (
                <div key={e._id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-md p-4 flex items-center gap-4 cursor-pointer">
                  <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                    <img
                      src={c.thumbnailUrl || 'https://via.placeholder.com/120x120/4f46e5/ffffff?text=C'}
                      alt={c.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900">{c.title}</h4>
                    <p className="text-xs text-gray-500">{c.category}</p>
                    <ProgressBar value={e.progress || 0} showLabel={false} className="h-2" />
                  </div>
                  <Button variant="ghost" size="small" onClick={() => {}}>
                    Continue
                  </Button>
                </div>
              )
            })}
          </div>
        )}
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-gray-900 mb-3">Completed Courses</h3>
        {completed.length === 0 ? (
          <EmptyState title="No completed courses" description="Complete courses to see them here." />
        ) : (
          <div className="space-y-3">
            {completed.map((e) => {
              const c = e.courseId
              return (
                <div key={e._id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-md p-4 flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-700 font-bold">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900">{c.title}</h4>
                    <p className="text-xs text-gray-500">{c.category}</p>
                  </div>
                  <span className="text-xs font-medium text-green-600">Completed</span>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
