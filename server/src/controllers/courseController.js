import Course from '../models/Course.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { AppError } from '../utils/AppError.js'
import { logInteraction } from '../services/recommendationService.js'
import mongoose from 'mongoose'

export const listCourses = asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 10,
    search,
    category,
    level,
    skill,
    sort = '-createdAt',
  } = req.query

  const filter = { status: 'published' }
  if (search) {
    filter.$text = { $search: search }
  }
  if (category) filter.category = category
  if (level) filter.level = level
  if (skill) filter.skillsTaught = skill

  const pageNum = Math.max(parseInt(page, 10), 1)
  const limitNum = Math.min(Math.max(parseInt(limit, 10), 1), 50)
  const skip = (pageNum - 1) * limitNum

  const courses = await Course.find(filter)
    .sort(sort)
    .skip(skip)
    .limit(limitNum)
    .lean()

  const total = await Course.countDocuments(filter)

  res.status(200).json({
    success: true,
    data: {
      courses,
      pagination: { page: pageNum, limit: limitNum, total, pages: Math.ceil(total / limitNum) },
    },
  })
})

export const getCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.courseId).lean()
  if (!course) throw new AppError('Course not found', 404)
  if (course.status !== 'published') throw new AppError('Course is not published', 403)

  if (req.user) {
    await logInteraction(req.user.id, course._id, 'view', 1)
  }

  res.status(200).json({ success: true, data: { course } })
})

export const createCourse = asyncHandler(async (req, res) => {
  const course = await Course.create(req.body)
  res.status(201).json({ success: true, data: { course } })
})

export const updateCourse = asyncHandler(async (req, res) => {
  let course = await Course.findById(req.params.courseId)
  if (!course) throw new AppError('Course not found', 404)
  if (course.instructorId.toString() !== req.user.id && req.user.role !== 'admin') {
    throw new AppError('Not authorized to update this course', 403)
  }
  course = await Course.findByIdAndUpdate(req.params.courseId, req.body, {
    new: true,
    runValidators: true,
  })
  res.status(200).json({ success: true, data: { course } })
})

export const deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.courseId)
  if (!course) throw new AppError('Course not found', 404)
  if (course.instructorId.toString() !== req.user.id && req.user.role !== 'admin') {
    throw new AppError('Not authorized to delete this course', 403)
  }
  await course.deleteOne()
  res.status(200).json({ success: true, message: 'Course deleted' })
})

export const publishCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.courseId)
  if (!course) throw new AppError('Course not found', 404)
  if (course.instructorId.toString() !== req.user.id && req.user.role !== 'admin') {
    throw new AppError('Not authorized to publish this course', 403)
  }
  course.status = req.body.status || 'published'
  await course.save()
  res.status(200).json({ success: true, data: { course } })
})

export const getInstructorCourses = asyncHandler(async (req, res) => {
  const courses = await Course.find({ instructorId: req.user.id }).lean()
  res.status(200).json({ success: true, data: { courses } })
})
