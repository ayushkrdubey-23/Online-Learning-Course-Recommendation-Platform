import { useEffect, useState } from 'react'
import { userService } from '../services/userService.js'
import { INTERESTS, CURRENT_SKILLS, TARGET_SKILLS } from '../utils/constants.js'
import { Button } from '../components/common/Button.jsx'
import { Loader } from '../components/common/Loader.jsx'

const inputClasses =
  'block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors'
const labelClasses = 'block text-sm font-medium text-gray-700 mb-1'

export default function ProfilePage() {
  const [user, setUser] = useState(null)
  const [form, setForm] = useState({
    name: '',
    interests: [],
    currentSkills: [],
    targetSkills: [],
    learningLevel: 'beginner',
    learningGoal: '',
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  const load = async () => {
    try {
      const res = await userService.getProfile()
      const u = res.data.user
      setUser(u)
      setForm({
        name: u.name || '',
        interests: u.interests || [],
        currentSkills: u.currentSkills || [],
        targetSkills: u.targetSkills || [],
        learningLevel: u.learningLevel || 'beginner',
        learningGoal: u.learningGoal || '',
      })
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const toggle = (array, value) =>
    array.includes(value) ? array.filter((v) => v !== value) : [...array, value]

  const handleSave = async (event) => {
    event.preventDefault()
    setSaving(true)
    setMessage('')
    try {
      await userService.updateProfile({
        name: form.name,
        learningLevel: form.learningLevel,
        learningGoal: form.learningGoal,
      })
      await userService.updateInterests(form.interests)
      await userService.updateSkills(form.currentSkills, form.targetSkills)
      setMessage('Profile saved successfully')
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to save profile')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <Loader message="Loading profile..." />

  return (
    <div className="max-w-3xl mx-auto py-8 px-4 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
        <p className="text-gray-500">Update your learning preferences.</p>
      </div>

      {message && (
        <div className="p-3 rounded-lg bg-green-50 text-sm text-green-700">{message}</div>
      )}

      <form onSubmit={handleSave} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-6">
        <div>
          <label className={labelClasses}>Full name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputClasses}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className={labelClasses}>Learning level</label>
            <select
              value={form.learningLevel}
              onChange={(e) => setForm({ ...form, learningLevel: e.target.value })}
              className={inputClasses}
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
          <div>
            <label className={labelClasses}>Learning goal</label>
            <input
              type="text"
              value={form.learningGoal}
              onChange={(e) => setForm({ ...form, learningGoal: e.target.value })}
              className={inputClasses}
            />
          </div>
        </div>

        <div>
          <label className={labelClasses}>Interests</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {INTERESTS.map((i) => (
              <button
                key={i}
                type="button"
                onClick={() => setForm({ ...form, interests: toggle(form.interests, i) })}
                className={`flex items-center gap-2 p-2 rounded-lg border text-sm transition-colors ${
                  form.interests.includes(i)
                    ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                    : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className={`w-4 h-4 rounded-full flex items-center justify-center text-xs ${
                  form.interests.includes(i) ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-400 border border-gray-300'
                }`}>
                  {form.interests.includes(i) ? '✓' : ''}
                </span>
                {i}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className={labelClasses}>Current skills</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {CURRENT_SKILLS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setForm({ ...form, currentSkills: toggle(form.currentSkills, s) })}
                className={`flex items-center gap-2 p-2 rounded-lg border text-sm transition-colors ${
                  form.currentSkills.includes(s)
                    ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                    : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className={`w-4 h-4 rounded-full flex items-center justify-center text-xs ${
                  form.currentSkills.includes(s) ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-400 border border-gray-300'
                }`}>
                  {form.currentSkills.includes(s) ? '✓' : ''}
                </span>
                {s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className={labelClasses}>Target skills</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {TARGET_SKILLS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setForm({ ...form, targetSkills: toggle(form.targetSkills, s) })}
                className={`flex items-center gap-2 p-2 rounded-lg border text-sm transition-colors ${
                  form.targetSkills.includes(s)
                    ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                    : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className={`w-4 h-4 rounded-full flex items-center justify-center text-xs ${
                  form.targetSkills.includes(s) ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-400 border border-gray-300'
                }`}>
                  {form.targetSkills.includes(s) ? '✓' : ''}
                </span>
                {s}
              </button>
            ))}
          </div>
        </div>

        <Button variant="primary" type="submit" disabled={saving} className="w-auto">
          {saving ? 'Saving...' : 'Save changes'}
        </Button>
      </form>
    </div>
  )
}
