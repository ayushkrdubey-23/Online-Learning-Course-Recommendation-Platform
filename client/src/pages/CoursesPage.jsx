import { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { courseService, enrollmentService } from '../services/courseService.js'
import { CATEGORIES, LEVELS } from '../utils/constants.js'
import { Loader } from '../components/common/Loader.jsx'
import { EmptyState } from '../components/common/EmptyState.jsx'
import { CourseCard } from '../components/courses/CourseCard.jsx'
import { CourseFilters } from '../components/courses/CourseFilters.jsx'
import { Search } from 'lucide-react'

const DEFAULT_PAGINATION = {
  page: 1,
  limit: 10,
  total: 0,
  pages: 0,
}

export default function CoursesPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const [courses, setCourses] = useState([])
  const [pagination, setPagination] = useState(DEFAULT_PAGINATION)

  const [activeFilters, setActiveFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    level: searchParams.get('level') || '',
    skill: searchParams.get('skill') || '',
    page: 1,
  })

  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionError, setActionError] = useState('')
  const [enrollingCourseId, setEnrollingCourseId] = useState(null)

  const fetchCourses = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await courseService.list({
        page: activeFilters.page || 1,
        limit: 10,
        search: activeFilters.search || undefined,
        category: activeFilters.category || undefined,
        level: activeFilters.level || undefined,
        skill: activeFilters.skill || undefined,
      })

      const payload = response.data?.data ?? response.data
      const courseList = Array.isArray(payload?.courses)
        ? payload.courses
        : []

      setCourses(courseList)
      setPagination(payload?.pagination ?? DEFAULT_PAGINATION)

      const allSkills = new Set()

      courseList.forEach((course) => {
        ;(course.skillsTaught || []).forEach((skill) => {
          allSkills.add(skill)
        })
      })

      setSkills([...allSkills])
    } catch (err) {
      console.error('Failed to load courses:', err)
      setCourses([])
      setPagination(DEFAULT_PAGINATION)
      setError(
        err.response?.data?.message ||
        'Unable to load courses. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleEnroll = async (course) => {
    if (!course?._id || enrollingCourseId) return

    setActionError('')
    setEnrollingCourseId(course._id)

    try {
      await enrollmentService.enroll(course._id)
      navigate(`/learn/${course._id}`)
    } catch (err) {
      const message =
        err.response?.data?.message || 'Enrollment failed. Please try again.'

      if (message.toLowerCase().includes('already enrolled')) {
        navigate(`/learn/${course._id}`)
        return
      }

      if (err.response?.status === 401) {
        navigate('/login')
        return
      }

      setActionError(message)
    } finally {
      setEnrollingCourseId(null)
    }
  }

  useEffect(() => {
    fetchCourses()
  }, [activeFilters])

  const handleChange = (updates) => {
    setActiveFilters((previous) => ({
      ...previous,
      ...updates,
      page: 1,
    }))
  }

  const handleClear = () => {
    setActiveFilters({
      search: '',
      category: '',
      level: '',
      skill: '',
      page: 1,
    })
  }

  const handlePage = (page) => {
    setActiveFilters((previous) => ({
      ...previous,
      page,
    }))
  }

  if (loading) {
    return <Loader message="Loading courses..." />
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row justify-between items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Browse Courses
          </h1>
          <p className="text-gray-500">
            Explore courses and start learning.
          </p>
        </div>

        <button
          onClick={handleClear}
          className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <Search className="w-4 h-4" />
          Reset
        </button>
      </div>

      {actionError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {actionError}
        </div>
      )}

      <CourseFilters
        categories={CATEGORIES}
        levels={LEVELS}
        skills={skills}
        activeFilters={activeFilters}
        onChange={handleChange}
        onClear={handleClear}
      />

      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
          <button
            onClick={fetchCourses}
            className="ml-3 font-semibold underline"
          >
            Retry
          </button>
        </div>
      ) : courses.length === 0 ? (
        <EmptyState
          title="No courses found"
          description="Try adjusting your search or filters."
          action={handleClear}
          actionLabel="Clear filters"
        />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {courses.map((course) => (
              <div key={course._id}>
                <CourseCard
                  course={course}
                  onEnroll={handleEnroll}
                  enrolling={enrollingCourseId === course._id}
                />
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-4">
            <div className="flex gap-1">
              <button
                onClick={() => handlePage(Math.max(1, pagination.page - 1))}
                disabled={pagination.page <= 1}
                className="px-3 py-2 rounded-lg border text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Prev
              </button>

              <span className="px-3 py-2 rounded-lg border text-sm font-medium bg-gray-50">
                {pagination.page} of {pagination.pages}
              </span>

              <button
                onClick={() =>
                  handlePage(
                    Math.min(pagination.pages, pagination.page + 1)
                  )
                }
                disabled={pagination.page >= pagination.pages}
                className="px-3 py-2 rounded-lg border text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}