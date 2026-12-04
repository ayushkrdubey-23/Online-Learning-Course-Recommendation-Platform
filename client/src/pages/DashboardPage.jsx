import { useEffect, useState } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import { dashboardService } from '../services/dashboardService.js'
import { recommendationService } from '../services/recommendationService.js'
import { userService } from '../services/userService.js'
import { Loader } from '../components/common/Loader.jsx'
import { EmptyState } from '../components/common/EmptyState.jsx'
import { ProgressBar } from '../components/common/ProgressBar.jsx'
import { RecommendationSection } from '../components/recommendations/RecommendationSection.jsx'
import { ProgressChart } from '../components/progress/ProgressChart.jsx'
import { formatPercent, formatDuration } from '../utils/formatters.js'
import { BookOpen, Play, ShieldCheck, GraduationCap, Clock } from 'lucide-react'

export default function DashboardPage() {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [activity, setActivity] = useState([])
  const [recommendations, setRecommendations] = useState({})
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  const load = async () => {
    try {
      const [s, a, r, p] = await Promise.all([
        dashboardService.stats(),
        dashboardService.activity(),
        recommendationService.home(),
        userService.getProfile(),
      ])
      setStats(s.data.overview)
      setActivity(a.data.weekly)
      setRecommendations(r.data.sections || {})
      setProfile(p.data.user)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  if (loading) return <Loader message="Loading dashboard..." />

  const completedPct = stats?.totalEnrolled
    ? Math.round((stats.completedCourses / stats.totalEnrolled) * 100)
    : 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.name}</h1>
        <p className="text-gray-500">
          Here is your learning progress. Keep going!
        </p>
      </div>

      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-md p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Total enrolled</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalEnrolled}</p>
              </div>
              <GraduationCap className="w-8 h-8 text-gray-200" />
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-md p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Completed</p>
                <p className="text-2xl font-bold text-green-600">{stats.completedCourses}</p>
              </div>
              <BookOpen className="w-8 h-8 text-gray-200" />
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-md p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">In progress</p>
                <p className="text-2xl font-bold text-indigo-600">{stats.inProgressCourses}</p>
              </div>
              <Play className="w-8 h-8 text-gray-200" />
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-shadow hover:shadow-md p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Overall progress</p>
                <p className="text-2xl font-bold text-gray-900">{formatPercent(completedPct)}</p>
              </div>
              <ShieldCheck className="w-8 h-8 text-gray-200" />
            </div>
          </div>
        </div>
      )}

      <div className="card p-6">
        <h3 className="font-semibold text-gray-900 mb-4">Learning activity</h3>
        <ProgressChart data={activity} type="bar" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <RecommendationSection
            title="Recommended For You"
            subtitle="Based on your interests and skills"
            courses={recommendations['recommended-for-you'] || []}
          />
          <RecommendationSection
            title="Because You Watched"
            subtitle="Related to your viewing history"
            courses={recommendations['because-you-watched'] || []}
          />
          <RecommendationSection
            title="Improve Your Skills"
            subtitle="Courses that teach your missing target skills"
            courses={recommendations['improve-your-skills'] || []}
          />
        </div>
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Popular Among Similar Learners</h3>
            <RecommendationSection
              courses={recommendations['popular-among-similar-learners'] || []}
            />
          </div>
          <div className="card p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4" /> Continue Learning
            </h3>
            <EmptyState title="No courses in progress" description="Start exploring courses to continue learning here." />
          </div>
        </div>
      </div>
    </div>
  )
}
