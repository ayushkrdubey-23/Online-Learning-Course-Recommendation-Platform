import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { recommendationService } from '../services/recommendationService.js'
import { courseService } from '../services/courseService.js'
import { Loader } from '../components/common/Loader.jsx'
import { EmptyState } from '../components/common/EmptyState.jsx'
import { RecommendationSection } from '../components/recommendations/RecommendationSection.jsx'
import { Button } from '../components/common/Button.jsx'

export default function RecommendationsPage() {
  const { courseId } = useParams()
  const [home, setHome] = useState(null)
  const [because, setBecause] = useState(null)
  const [skillGap, setSkillGap] = useState(null)
  const [loading, setLoading] = useState(true)

  const load = async () => {
    try {
      const [h, b, s] = await Promise.all([
        recommendationService.home(),
        courseId ? recommendationService.becauseYouWatched(courseId) : null,
        recommendationService.skillGap(),
      ])
      setHome(h.data.sections || {})
      setBecause(b ? b.data : { recommendations: [] })
      setSkillGap(s.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [courseId])

  if (loading) return <Loader message="Loading recommendations..." />

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Recommendations</h1>
        <p className="text-gray-500">Courses picked just for you.</p>
      </div>

      <RecommendationSection
        title="Recommended For You"
        subtitle="Based on your interests, skills, and learning behavior"
        courses={home?.['recommended-for-you'] || []}
      />

      {courseId ? (
        <RecommendationSection
          title="Because You Watched"
          subtitle="Related to the course you are viewing"
          courses={because?.recommendations || []}
          emptyMessage="No related courses found yet."
        />
      ) : null}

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
