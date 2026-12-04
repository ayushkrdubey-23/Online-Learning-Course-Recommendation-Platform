import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { userService } from '../services/userService.js'
import { INTERESTS, CURRENT_SKILLS, TARGET_SKILLS, LEARNING_LEVELS } from '../utils/constants.js'
import { Button } from '../components/common/Button.jsx'
import { AlertCircle, ChevronRight } from 'lucide-react'

const labelClasses = 'block text-sm font-medium text-gray-700 mb-1'

export default function OnboardingPage() {
  const [form, setForm] = useState({
    interests: [],
    currentSkills: [],
    targetSkills: [],
    learningLevel: 'beginner',
    learningGoal: '',
  })
  const [step, setStep] = useState(1)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const toggle = (array, value) =>
    array.includes(value) ? array.filter((v) => v !== value) : [...array, value]

  const validate = () => {
    const e = {}
    if (form.interests.length === 0) e.interests = 'Select at least one interest'
    if (form.targetSkills.length === 0) e.targetSkills = 'Select at least one target skill'
    if (!form.learningGoal) e.learningGoal = 'Please share your learning goal'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!validate()) return
    setLoading(true)
    setServerError('')
    try {
      await userService.updateInterests(form.interests)
      await userService.updateSkills(form.currentSkills, form.targetSkills)
      await userService.updateProfile({
        learningLevel: form.learningLevel,
        learningGoal: form.learningGoal,
      })
      navigate('/dashboard')
    } catch (err) {
      setServerError(err.response?.data?.message || 'Failed to save profile')
    } finally {
      setLoading(false)
    }
  }

  const steps = [
    { title: 'Your Interests', items: INTERESTS, key: 'interests' },
    { title: 'Current Skills', items: CURRENT_SKILLS, key: 'currentSkills' },
    { title: 'Target Skills', items: TARGET_SKILLS, key: 'targetSkills' },
  ]
  const current = steps[step - 1]

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <Link to="/dashboard" className="text-sm text-indigo-600 hover:underline mb-4 inline-block">
          ← Back to dashboard
        </Link>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {step <= 3 ? current.title : 'Learning Details'}
          </h2>
          <p className="text-gray-500 mb-6">
            {step <= 3 ? 'Select all that apply' : 'Tell us about your learning goals'}
          </p>

          {serverError && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 text-sm text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {serverError}
            </div>
          )}

          {step <= 3 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {current.items.map((item) => {
                const selected = form[current.key].includes(item)
                return (
                  <button
                    key={item}
                    onClick={() =>
                      setForm({ ...form, [current.key]: toggle(form[current.key], item) })
                    }
                    className={`flex flex-col items-center gap-2 p-3 rounded-lg border transition-colors ${
                      selected
                        ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                        : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      selected ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-400 border border-gray-300'
                    }`}>
                      {selected ? '✓' : ''}
                    </span>
                    <span className="text-sm font-medium">{item}</span>
                  </button>
                )
              })}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className={labelClasses}>Learning level</label>
                <select
                  value={form.learningLevel}
                  onChange={(e) => setForm({ ...form, learningLevel: e.target.value })}
                  className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  {LEARNING_LEVELS.map((l) => (
                    <option key={l} value={l}>
                      {l.charAt(0).toUpperCase() + l.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClasses}>Learning goal</label>
                <textarea
                  value={form.learningGoal}
                  onChange={(e) => setForm({ ...form, learningGoal: e.target.value })}
                  rows={3}
                  className="block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="e.g. Become a full-stack developer..."
                />
                {errors.learningGoal && <p className="text-xs text-red-600 mt-1">{errors.learningGoal}</p>}
              </div>
            </form>
          )}

          <div className="mt-8 flex justify-between items-center">
            {step > 1 && (
              <Button variant="outline" onClick={() => setStep((s) => s - 1)}>
                Back
              </Button>
            )}
            <span className="text-sm text-gray-500">
              Step {step} of {steps.length + 1}
            </span>
            <Button
              variant="primary"
              onClick={() =>
                step <= 3 ? setStep((s) => s + 1) : handleSubmit
              }
              disabled={loading}
            >
              {step <= 3 ? 'Next' : 'Finish setup'}
              {step <= 3 && <ChevronRight className="ml-2 w-4 h-4" />}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
