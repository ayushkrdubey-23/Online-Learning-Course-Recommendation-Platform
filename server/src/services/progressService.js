import Progress from '../models/Progress.js'
import Course from '../models/Course.js'
import Enrollment from '../models/Enrollment.js'

export const computePercentage = (completed, total) => {
  if (total === 0) return 0
  return Math.round((completed / total) * 100)
}

export const calculateProgress = async (userId, courseId) => {
  const course = await Course.findById(courseId).lean()
  if (!course) throw new Error('Course not found')

  const totalLessons = course.modules.reduce(
    (sum, m) => sum + m.lessons.length,
    0
  )

  const progress = await Progress.findOne({ userId, courseId }).lean()
  const completedCount = progress ? progress.completedLessonIds.length : 0
  const percentage = totalLessons === 0 ? 0 : Math.round((completedCount / totalLessons) * 100)

  return {
    courseId,
    totalLessons,
    completedLessons: completedCount,
    completedLessonIds: progress
      ? progress.completedLessonIds.map((id) => id.toString())
      : [],
    progressPercentage: percentage,
    totalWatchedSeconds: progress ? progress.totalWatchedSeconds : 0,
    lastAccessedLessonId: progress ? progress.lastAccessedLessonId : null,
  }
}

export const getOverview = async (userId) => {
  const enrollments = await Enrollment.find({ userId }).lean()
  const progresses = await Progress.find({ userId }).lean()

  let totalWatchedSeconds = 0
  let completedLessons = 0
  let totalLessonsAll = 0
  let completedCourses = 0
  let inProgressCourses = 0

  for (const enrollment of enrollments) {
    const course = await Course.findById(enrollment.courseId).lean()
    if (!course) continue

    const totalLessons = course.modules.reduce(
      (sum, module) => sum + module.lessons.length,
      0
    )

    const progress = progresses.find(
      (item) => item.courseId.toString() === enrollment.courseId.toString()
    )

    const completed = progress ? progress.completedLessonIds.length : 0

    totalLessonsAll += totalLessons
    completedLessons += completed
    totalWatchedSeconds += progress ? progress.totalWatchedSeconds : 0

    if (enrollment.status === 'completed' || (totalLessons > 0 && completed >= totalLessons)) {
      completedCourses++
    } else {
      inProgressCourses++
    }
  }

  return {
    totalEnrolled: enrollments.length,
    completedCourses,
    inProgressCourses,
    completedLessons,
    totalLessons: totalLessonsAll,
    overallProgressPercentage: totalLessonsAll > 0
      ? Math.round((completedLessons / totalLessonsAll) * 100)
      : 0,
    totalWatchedSeconds,
    totalLearningHours: Math.round((totalWatchedSeconds / 3600) * 100) / 100,
  }
}

