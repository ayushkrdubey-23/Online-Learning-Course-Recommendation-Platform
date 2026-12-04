import { useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { courseService } from '../services/courseService.js'
import { CATEGORIES, LEVELS } from '../utils/constants.js'
import { Loader } from '../components/common/Loader.jsx'
import { EmptyState } from '../components/common/EmptyState.jsx'
import { CourseCard } from '../components/courses/CourseCard.jsx'
import { CourseFilters } from '../components/courses/CourseFilters.jsx'
import { formatDuration } from '../utils/formatters.js'
import { Search } from 'lucide-react'

export default function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const [courses, setCourses] = useState([])
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, pages: 0 })
  const [activeFilters, setActiveFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    level: searchParams.get('level') || '',
    skill: searchParams.get('skill') || '',
  })
  const [skills, setSkills] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchCourses = async () => {
    setLoading(true)
    try {
      const res = await courseService.list({
        page: activeFilters.page || 1,
        limit: 10,
        search: activeFilters.search || undefined,
        category: activeFilters.category || undefined,
        level: activeFilters.level || undefined,
        skill: activeFilters.skill || undefined,
      })
      setCourses(res.data.courses)
      setPagination(res.data.pagination)
      const allSkills = new Set()
      res.data.courses.forEach((c) => (c.skillsTaught || []).forEach((s) => allSkills.add(s)))
      setSkills([...allSkills])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCourses()
  }, [activeFilters])

  const handleChange = (updates) => {
    setActiveFilters((prev) => ({ ...prev, ...updates, page: 1 }))
  }

  const handleClear = () => {
    setActiveFilters({ search: '', category: '', level: '', skill: '', page: 1 })
  }

  const handlePage = (page) => {
    setActiveFilters((prev) => ({ ...prev, page }))
  }

  if (loading) return <Loader message="Loading courses..." />

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row justify-between items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Browse Courses</h1>
          <p className="text-gray-500">Explore courses and start learning.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => navigate('/courses')}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <Search className="w-4 h-4" /> Reset
          </button>
        </div>
      </div>

      <CourseFilters
        categories={CATEGORIES}
        levels={LEVELS}
        skills={skills}
        activeFilters={activeFilters}
        onChange={handleChange}
        onClear={handleClear}
      />

      {courses.length === 0 ? (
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
                <CourseCard course={course} />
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
                onClick={() => handlePage(Math.min(pagination.pages, pagination.page + 1))}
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
