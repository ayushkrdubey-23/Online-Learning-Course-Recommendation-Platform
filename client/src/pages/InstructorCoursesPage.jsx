import { useEffect, useState } from 'react'
import { courseService } from '../services/courseService.js'
import { Loader } from '../components/common/Loader.jsx'
import { EmptyState } from '../components/common/EmptyState.jsx'
import { Button } from '../components/common/Button.jsx'
import { Plus, Edit3 } from 'lucide-react'

const inputClasses =
  'block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors'
const labelClasses = 'block text-sm font-medium text-gray-700 mb-1'

export default function InstructorCoursesPage() {
  const [courses, setCourses] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({
    title: '',
    slug: '',
    shortDescription: '',
    description: '',
    category: 'Web Development',
    tags: [],
    skillsTaught: [],
    prerequisites: '',
    level: 'beginner',
    duration: 0,
    thumbnailUrl: '',
    modules: [],
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  const load = async () => {
    try {
      const res = await courseService.instructor()
      setCourses(res.data.courses || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const newForm = () => ({
    title: '',
    slug: '',
    shortDescription: '',
    description: '',
    category: 'Web Development',
    tags: [],
    skillsTaught: [],
    prerequisites: '',
    level: 'beginner',
    duration: 0,
    thumbnailUrl: '',
    modules: [],
  })

  const handleSave = async (event) => {
    event.preventDefault()
    setSaving(true)
    setMessage('')
    try {
      if (editing) {
        await courseService.update(editing, form)
      } else {
        await courseService.create(form)
      }
      setEditing(null)
      setForm(newForm())
      await load()
      setMessage('Course saved successfully')
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to save course')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Loader message="Loading courses..." />

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row justify-between items-end gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Courses</h1>
          <p className="text-gray-500">Manage your courses as an instructor.</p>
        </div>
        <Button variant="primary" onClick={() => { setForm(newForm()); setEditing(null) }}>
          <Plus className="w-4 h-4 mr-2" /> New course
        </Button>
      </div>

      {message && <div className="p-3 rounded-lg bg-green-50 text-sm text-green-700">{message}</div>}

      {courses.length === 0 ? (
        <EmptyState title="No courses yet" description="Create your first course to get started." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course) => (
            <div key={course._id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden p-4">
              <div className="flex justify-between items-start mb-3">
                <h4 className="font-semibold text-gray-900">{course.title}</h4>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                  course.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                }`}>
                  {course.status}
                </span>
              </div>
              <p className="text-xs text-gray-500 mb-3">{course.shortDescription}</p>
              <div className="flex gap-2">
                <Button variant="ghost" size="small" onClick={() => { setForm({ ...course, modules: course.modules || [] }); setEditing(course._id) }}>
                  <span className="mr-1">Edit</span>
                </Button>
                <Button variant="outline" size="small" onClick={() => { }}>
                  <span className="mr-1">View</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Edit course</h3>
          <form onSubmit={handleSave} className="space-y-4 max-w-xl">
            <div>
              <label className={labelClasses}>Title</label>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputClasses} />
            </div>
            <div>
              <label className={labelClasses}>Slug</label>
              <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className={inputClasses} />
            </div>
            <div>
              <label className={labelClasses}>Short description</label>
              <input value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} className={inputClasses} />
            </div>
            <div>
              <label className={labelClasses}>Description</label>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className={inputClasses} />
            </div>
            <div>
              <label className={labelClasses}>Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={inputClasses}>
                <option value="Web Development">Web Development</option>
                <option value="Data Science">Data Science</option>
                <option value="Artificial Intelligence">Artificial Intelligence</option>
                <option value="Cybersecurity">Cybersecurity</option>
              </select>
            </div>
            <div>
              <label className={labelClasses}>Level</label>
              <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })} className={inputClasses}>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label className={labelClasses}>Duration (hours)</label>
              <input type="number" value={form.duration} onChange={(e) => setForm({ ...form, duration: Number(e.target.value) })} className={inputClasses} />
            </div>
            <div className="flex gap-3">
              <Button variant="primary" type="submit" disabled={saving} className="flex-1">
                {saving ? 'Saving...' : 'Save course'}
              </Button>
              <Button variant="ghost" onClick={() => setEditing(null)}>Cancel</Button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
