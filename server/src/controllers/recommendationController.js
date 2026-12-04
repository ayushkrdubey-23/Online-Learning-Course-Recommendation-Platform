import { getRecommendations, getBecauseYouWatched, getSkillGapRecommendations } from '../services/recommendationService.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const home = asyncHandler(async (req, res) => {
  const userId = req.user ? req.user.id : null
  if (!userId) {
    return res.status(200).json({ success: true, data: { recommendations: [], sections: {} } })
  }

  const { recommendations } = await getRecommendations(userId, 20)
  const becauseYouWatched = []
  const skillGap = await getSkillGapRecommendations(userId, 10)

  const sections = {
    'recommended-for-you': recommendations.slice(0, 6),
    'because-you-watched': becauseYouWatched,
    'improve-your-skills': skillGap.recommendations.slice(0, 6),
    'popular-among-similar-learners': recommendations.slice(6, 12),
  }

  res.status(200).json({ success: true, data: { sections, total: recommendations.length } })
})

export const becauseYouWatched = asyncHandler(async (req, res) => {
  const result = await getBecauseYouWatched(req.params.courseId, req.user.id, 8)
  res.status(200).json({ success: true, data: result })
})

export const skillGap = asyncHandler(async (req, res) => {
  const result = await getSkillGapRecommendations(req.user.id, 10)
  res.status(200).json({ success: true, data: result })
})
