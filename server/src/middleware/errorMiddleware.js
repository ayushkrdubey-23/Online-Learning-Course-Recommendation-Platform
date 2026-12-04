import { AppError } from '../utils/AppError.js'

export const errorMiddleware = (err, req, res, next) => {
  let error = { ...err }
  error.message = err.message

  if (err.name === 'CastError') {
    const message = 'Resource not found'
    error = new AppError(message, 404)
  }
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0]
    const message = `Duplicate ${field} entered`
    error = new AppError(message, 400)
  }
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors)
      .map((val) => val.message)
      .join(', ')
    error = new AppError(message, 400)
  }

  const statusCode = error.statusCode || 500
  const status = error.status || 'error'

  res.status(statusCode).json({
    success: false,
    status,
    message: error.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  })
}

export const notFoundMiddleware = (req, res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404))
}
