export const notFoundMiddleware = (req, res, next) => {
  res.status(404).json({
    success: false,
    status: 'fail',
    message: `Route ${req.originalUrl} not found`,
  })
}
