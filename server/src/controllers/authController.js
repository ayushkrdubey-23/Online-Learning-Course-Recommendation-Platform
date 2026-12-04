import User from '../models/User.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { AppError } from '../utils/AppError.js'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'Lax',
  secure: process.env.NODE_ENV === 'production',
  maxAge: 7 * 24 * 60 * 60 * 1000,
}

const signToken = (id) =>
  jwt.sign({ id, role: 'learner' }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  })

const sendToken = (user, statusCode, res) => {
  const token = signToken(user._id)
  res.cookie(process.env.COOKIE_NAME || 'olcp_token', token, COOKIE_OPTIONS)
  res.status(statusCode).json({
    success: true,
    token,
    data: { user },
  })
}

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body

  if (!name || !email || !password) {
    throw new AppError('Please provide name, email and password', 400)
  }
  if (password.length < 8) {
    throw new AppError('Password must be at least 8 characters', 400)
  }

  const existingUser = await User.findOne({ email: email.toLowerCase() })
  if (existingUser) {
    throw new AppError('Email already registered', 400)
  }

  const passwordHash = await bcrypt.hash(password, 12)
  const user = await User.create({
    name,
    email: email.toLowerCase(),
    passwordHash,
    role: role || 'learner',
  })

  sendToken(user, 201, res)
})

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    throw new AppError('Please provide email and password', 400)
  }

  const user = await User.findOne({ email: email.toLowerCase() }).select('+passwordHash')
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw new AppError('Invalid email or password', 401)
  }

  sendToken(user, 200, res)
})

export const logout = asyncHandler(async (req, res) => {
  res.cookie(process.env.COOKIE_NAME || 'olcp_token', '', {
    httpOnly: true,
    sameSite: 'Lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 0,
  })
  res.status(200).json({ success: true, message: 'Logged out' })
})

export const me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id)
  if (!user) throw new AppError('User not found', 404)
  res.status(200).json({ success: true, data: { user } })
})
