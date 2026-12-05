import Enrollment from '../models/Enrollment.js'
import Course from '../models/Course.js'
import Progress from '../models/Progress.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { AppError } from '../utils/AppError.js'
import { logInteraction } from '../services/recommendationService.js'
import { calculateProgress } from '../services/progressService.js'

export const enroll = asyncHandler(async (req, res) => {
  const { courseId } = req.body
  const userId = req.user.id

  const course = await Course.findById(courseId)
  if (!course) throw new AppError('Course not found', 404)
  if (course.status !== 'published') throw new AppError('Course is not published', 403)

  const existing = await Enrollment.findOne({ userId, courseId })
  if (existing) throw new AppError('Already enrolled in this course', 400)

  const enrollment = await Enrollment.create({ userId, courseId })
  await logInteraction(userId, courseId, 'enroll', 3)

  await Progress.findOneAndUpdate(
    { userId, courseId },
    { $setOnInsert: { completedLessonIds: [], totalWatchedSeconds: 0, progressPercentage: 0 } },
    { upsert: true, new: true }
  )

  await Course.findByIdAndUpdate(courseId, { $inc: { totalEnrollments: 1 } })

  res.status(201).json({ success: true, data: { enrollment } })
})

export const myEnrollments = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({ userId: req.user.id })
    .populate('courseId')
    .sort('-enrolledAt')
    .lean()

  const enrichedEnrollments = await Promise.all(
    enrollments.map(async (enrollment) => {
      if (!enrollment.courseId?._id) {
        return {
          ...enrollment,
          progress: 0,
          progressPercentage: 0,
          completedLessons: 0,
          totalLessons: 0,
        }
      }

      const progress = await calculateProgress(
        req.user.id,
        enrollment.courseId._id
      )

      return {
        ...enrollment,
        progress: progress.progressPercentage,
        progressPercentage: progress.progressPercentage,
        completedLessons: progress.completedLessons,
        totalLessons: progress.totalLessons,
      }
    })
  )

  res.status(200).json({
    success: true,
    data: { enrollments: enrichedEnrollments },
  })
})

export const getEnrollment = asyncHandler(async (req, res) => {
  const enrollment = await Enrollment.findOne({
    userId: req.user.id,
    courseId: req.params.courseId,
  }).populate('courseId')
  if (!enrollment) throw new AppError('Enrollment not found', 404)
  res.status(200).json({ success: true, data: { enrollment } })
})

