import Progress from '../models/Progress.js'
import Course from '../models/Course.js'
import Enrollment from '../models/Enrollment.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { AppError } from '../utils/AppError.js'
import { calculateProgress, getOverview as getOverviewService } from '../services/progressService.js'
import { logInteraction } from '../services/recommendationService.js'

export const getProgress = asyncHandler(async (req, res) => {
  const progress = await calculateProgress(req.user.id, req.params.courseId)
  res.status(200).json({ success: true, data: { progress } })
})

export const markLessonComplete = asyncHandler(async (req, res) => {
  const { courseId, lessonId } = req.params
  const userId = req.user.id

  const course = await Course.findById(courseId)
  if (!course) throw new AppError('Course not found', 404)

  const lessonIds = course.modules.flatMap((m) =>
    m.lessons.map((l) => l._id.toString())
  )
  if (!lessonIds.includes(lessonId)) throw new AppError('Invalid lesson reference', 400)

  let progress = await Progress.findOne({ userId, courseId })
  if (!progress) {
    progress = await Progress.create({
      userId,
      courseId,
      completedLessonIds: [],
      totalWatchedSeconds: 0,
      progressPercentage: 0,
    })
  }

  const alreadyCompleted = progress.completedLessonIds.some(
    (completedId) => completedId.toString() === lessonId
  )

  if (alreadyCompleted) {
    throw new AppError('Lesson already completed', 400)
  }

  progress.completedLessonIds.push(lessonId)
  progress.lastAccessedLessonId = lessonId
  await progress.save()

  const updated = await calculateProgress(userId, courseId)

  if (updated.progressPercentage === 100) {
    await logInteraction(userId, courseId, 'complete', 5)
    await Enrollment.findOneAndUpdate(
      { userId, courseId },
      { status: 'completed', completedAt: new Date() }
    )
  } else {
    await logInteraction(userId, courseId, 'watch', 1)
  }

  res.status(200).json({
    success: true,
    message: 'Lesson marked complete',
    data: { progress: updated },
  })
})

export const updateWatchedSeconds = asyncHandler(async (req, res) => {
  const { courseId } = req.params
  const { seconds, lessonId } = req.body
  const userId = req.user.id

  if (typeof seconds !== 'number' || seconds < 0) {
    throw new AppError('Valid seconds required', 400)
  }

  const progress = await Progress.findOne({ userId, courseId })
  if (!progress) throw new AppError('Progress record not found', 404)

  progress.totalWatchedSeconds += seconds
  if (lessonId) progress.lastAccessedLessonId = lessonId
  await progress.save()

  const updated = await calculateProgress(userId, courseId)
  res.status(200).json({ success: true, data: { progress: updated } })
})

export const getOverview = asyncHandler(async (req, res) => {
  const overview = await getOverviewService(req.user.id)
  res.status(200).json({ success: true, data: { overview } })
})
