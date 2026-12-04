import { getOverview } from '../services/progressService.js'
import Course from '../models/Course.js'
import User from '../models/User.js'
import Enrollment from '../models/Enrollment.js'
import QuizAttempt from '../models/QuizAttempt.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const stats = asyncHandler(async (req, res) => {
  const overview = await getOverview(req.user.id)
  res.status(200).json({ success: true, data: { overview } })
})

export const activity = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({ userId: req.user.id }).lean()
  const weekly = []
  const now = new Date()
  for (let i = 6; i >= 0; i--) {
    const day = new Date(now)
    day.setDate(now.getDate() - i)
    day.setHours(0, 0, 0, 0)
    const count = enrollments.filter(
      (e) => new Date(e.enrolledAt).toDateString() === day.toDateString()
    ).length
    weekly.push({ day: day.toLocaleDateString(undefined, { weekday: 'short' }), count })
  }

  const courseCount = await Course.countDocuments({ status: 'published' })
  const userCount = await User.countDocuments()

  res.status(200).json({
    success: true,
    data: { weekly, courseCount, userCount },
  })
})

export const health = asyncHandler(async (_req, res) => {
  res.status(200).json({ success: true, status: 'ok', timestamp: new Date().toISOString() })
})
