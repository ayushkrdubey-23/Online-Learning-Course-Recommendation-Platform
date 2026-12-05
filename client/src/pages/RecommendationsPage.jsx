import { useCallback, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { recommendationService } from '../services/recommendationService.js'
import { Loader } from '../components/common/Loader.jsx'
import { RecommendationSection } from '../components/recommendations/RecommendationSection.jsx'

export default function RecommendationsPage() {
  const { courseId } = useParams()
  const [home, setHome] = useState(null)
  const [because, setBecause] = useState(null)
  const [skillGap, setSkillGap] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    try {
      setError('')

      const [homeResponse, becauseResponse, skillGapResponse] =
        await Promise.all([
          recommendationService.home(),
          courseId
            ? recommendationService.becauseYouWatched(courseId)
            : Promise.resolve(null),
          recommendationService.skillGap(),
        ])

      const homePayload = homeResponse.data?.data ?? homeResponse.data
      const becausePayload = becauseResponse
        ? (becauseResponse.data?.data ?? becauseResponse.data)
        : { recommendations: [] }
      const skillGapPayload =
        skillGapResponse.data?.data ?? skillGapResponse.data

      setHome(homePayload?.sections ?? {})
      setBecause(becausePayload ?? { recommendations: [] })
      setSkillGap(skillGapPayload ?? { recommendations: [] })
    } catch (err) {
      console.error('Failed to load recommendations:', err)
      setError(
        err.response?.data?.message || 'Unable to load recommendations.'
      )
    } finally {
      setLoading(false)
    }
  }, [courseId])

  useEffect(() => {
    load()
  }, [load])

  if (loading) return <Loader message="Loading recommendations..." />

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Recommendations</h1>
        <p className="text-gray-500">Courses picked just for you.</p>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
          <button
            type="button"
            onClick={load}
            className="ml-3 font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      <RecommendationSection
        title="Recommended For You"
        subtitle="Based on your interests, skills, and learning behavior"
        courses={home?.['recommended-for-you'] || []}
      />

      {courseId && (
        <RecommendationSection
          title="Because You Watched"
          subtitle="Related to the course you are viewing"
          courses={because?.recommendations || []}
          emptyMessage="No related courses found yet."
        />
      )}

      <RecommendationSection
        title="Improve Your Skills"
        subtitle="Courses that teach your missing target skills"
        courses={skillGap?.recommendations || []}
        emptyMessage={
          skillGap?.reason || 'No skill-gap recommendations available.'
        }
      />

      <RecommendationSection
        title="Popular Among Similar Learners"
        subtitle="Courses learners like you found useful"
        courses={home?.['popular-among-similar-learners'] || []}
      />
    </div>
  )
}
