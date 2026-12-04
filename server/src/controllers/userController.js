import User from '../models/User.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { AppError } from '../utils/AppError.js'

export const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id)
  if (!user) throw new AppError('User not found', 404)
  res.status(200).json({ success: true, data: { user } })
})

export const updateProfile = asyncHandler(async (req, res) => {
  const { name, learningLevel, learningGoal } = req.body
  const user = await User.findById(req.user.id)
  if (!user) throw new AppError('User not found', 404)

  if (name) user.name = name
  if (learningLevel) user.learningLevel = learningLevel
  if (learningGoal) user.learningGoal = learningGoal
  await user.save()

  res.status(200).json({ success: true, data: { user } })
})

export const updateInterests = asyncHandler(async (req, res) => {
  const { interests } = req.body
  if (!Array.isArray(interests)) {
    throw new AppError('Interests must be an array', 400)
  }
  const user = await User.findById(req.user.id)
  if (!user) throw new AppError('User not found', 404)
  user.interests = interests
  await user.save()
  res.status(200).json({ success: true, data: { user } })
})

export const updateSkills = asyncHandler(async (req, res) => {
  const { currentSkills, targetSkills } = req.body
  const user = await User.findById(req.user.id)
  if (!user) throw new AppError('User not found', 404)
  if (currentSkills) user.currentSkills = currentSkills
  if (targetSkills) user.targetSkills = targetSkills
  await user.save()
  res.status(200).json({ success: true, data: { user } })
})
