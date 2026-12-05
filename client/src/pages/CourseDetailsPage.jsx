import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { courseService } from '../services/courseService.js'
import { enrollmentService } from '../services/courseService.js'
import { Loader } from '../components/common/Loader.jsx'
import { EmptyState } from '../components/common/EmptyState.jsx'
import { Button } from '../components/common/Button.jsx'
import { formatDuration } from '../utils/formatters.js'
import { Play, User, Clock } from 'lucide-react'

export default function CourseDetailsPage() {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [enrolled, setEnrolled] = useState(false)
  const [enrollLoading, setEnrollLoading] = useState(false)

  const fetchCourse = async () => {
    try {
      const res = await courseService.get(courseId)
      setCourse(res.data?.data?.course ?? res.data?.course ?? null)
      try {
        const e = await enrollmentService.get(courseId)
        setEnrolled(!!(e.data?.data?.enrollment ?? e.data?.enrollment))
      } catch (err) {
        setEnrolled(false)
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Course not found')
    } finally {
      setLoading(false)
    }
  }

  const handleEnroll = async () => {
    setEnrollLoading(true)
    try {
      await enrollmentService.enroll(courseId)
      setEnrolled(true)
      navigate(`/learn/${courseId}`)
    } catch (err) {
      setError(err.response?.data?.message || 'Enrollment failed')
    } finally {
      setEnrollLoading(false)
    }
  }

  useEffect(() => {
    fetchCourse()
  }, [courseId])

  if (loading) return <Loader message="Loading course..." />
  if (error || !course) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <EmptyState title={error || 'Course not found'} description="The course you are looking for could not be found." />
      </div>
    )
  }

  const modules = Array.isArray(course.modules) ? course.modules : []
  const totalLessons = modules.reduce((sum, m) => sum + (m.lessons?.length || 0), 0)

  return (
    <div className="space-y-6">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <Button variant="ghost" onClick={() => navigate(-1)} className="text-sm">
            <span className="mr-2">Back to courses</span>
          </Button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4">
        <div className="relative h-64 rounded-xl overflow-hidden mb-4">
          <img
            src={course.thumbnailUrl || 'https://via.placeholder.com/1200x400/4f46e5/ffffff?text=Course'}
            alt={course.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 p-4 w-full bg-linear-to-t from-black/70 to-transparent">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-100 bg-indigo-900/80 px-2 py-1 rounded">
              {course.category}
            </span>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{course.title}</h1>
            <p className="text-lg text-gray-600 mb-6">{course.shortDescription}</p>

            <div className="grid grid-cols-3 gap-4 mb-6 text-sm">
              <div className="p-3 rounded-lg border border-gray-200 bg-gray-50">
                <p className="text-gray-500 uppercase text-[10px] font-semibold">Instructor</p>
                <p className="font-medium text-gray-900 flex items-center gap-2">
                  <span className="w-3 h-3 text-gray-400" /> Demo Instructor
                </p>
              </div>
              <div className="p-3 rounded-lg border border-gray-200 bg-gray-50">
                <p className="text-gray-500 uppercase text-[10px] font-semibold">Level</p>
                <p className="font-medium text-gray-900">{course.level}</p>
              </div>
              <div className="p-3 rounded-lg border border-gray-200 bg-gray-50">
                <p className="text-gray-500 uppercase text-[10px] font-semibold">Duration</p>
                <p className="font-medium text-gray-900">
                  <span className="w-3 h-3 text-gray-400 mr-1" /> {formatDuration(course.duration)}
                </p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">{course.description}</p>
            </div>

            {course.skillsTaught && course.skillsTaught.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-2">Skills taught</h3>
                <div className="flex flex-wrap gap-2">
                  {course.skillsTaught.map((skill) => (
                    <span key={skill} className="px-3 py-1 rounded bg-indigo-50 text-indigo-700 text-sm font-medium border border-indigo-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {course.prerequisites && (
              <div className="mb-6 p-4 rounded-lg border border-gray-200 bg-gray-50">
                <h3 className="font-semibold text-gray-900 mb-2">Prerequisites</h3>
                <p className="text-gray-600 text-sm">{course.prerequisites}</p>
              </div>
            )}

            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-2">Modules &amp; Lessons ({totalLessons})</h3>
              <div className="space-y-3">
                {modules.map((module, mi) => (
                  <div key={mi} className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="bg-gray-50 px-4 py-2 flex justify-between items-center border-b border-gray-200">
                      <span className="font-semibold text-gray-800 text-sm">{module.title}</span>
                      <span className="text-xs text-gray-500">{module.lessons.length} lessons</span>
                    </div>
                    <ul className="divide-y divide-gray-100">
                      {module.lessons.map((lesson, li) => (
                        <li key={li} className="px-4 py-2 text-sm">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-700">{lesson.title}</span>
                            <span className="text-[10px] text-gray-400">{lesson.duration} min</span>
                          </div>
                          <p className="text-[10px] text-gray-500 mt-0.5">{lesson.description}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="card p-6 sticky top-6">
              <h3 className="font-semibold text-gray-900 mb-4">Enroll in this course</h3>
              {enrolled ? (
                <div className="space-y-3">
                  <div className="p-3 rounded bg-green-50 border border-green-100">
                    <p className="text-green-700 text-sm font-medium">You are enrolled</p>
                  </div>
                  <Button variant="primary" className="w-full" onClick={() => navigate(`/learn/${courseId}`)}>
                    <span className="mr-2">Start Learning</span>
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-gray-600">
                    Join {totalLessons} lessons across {modules.length} modules.
                  </p>
                  <Button variant="primary" className="w-full py-3" disabled={enrollLoading} onClick={handleEnroll}>
                    {enrollLoading ? 'Enrolling...' : 'Enroll now'}
                  </Button>
                  {error && <p className="text-sm text-red-600">{error}</p>}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


