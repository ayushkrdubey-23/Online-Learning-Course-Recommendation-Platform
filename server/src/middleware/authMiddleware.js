import { AppError } from '../utils/AppError.js'

export const authMiddleware = (req, res, next) => {
  const token = req.cookies && req.cookies[process.env.COOKIE_NAME || 'olcp_token']

  if (!token) {
    return next(new AppError('You are not logged in. Please log in to access this resource.', 401))
  }

  try {
    const jwt = require('jsonwebtoken')
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
    next()
  } catch (err) {
    return next(new AppError('Invalid or expired token. Please log in again.', 401))
  }
}

export const roleMiddleware = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return next(
      new AppError('You do not have permission to perform this action', 403)
    )
  }
  next()
}
