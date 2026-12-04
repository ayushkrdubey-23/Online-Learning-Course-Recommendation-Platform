import { Router } from 'express'
import * as progressController from '../controllers/progressController.js'
import { authMiddleware } from '../middleware/authMiddleware.js'

const router = Router()

router.get('/:courseId', authMiddleware, progressController.getProgress)
router.patch('/:courseId/lessons/:lessonId', authMiddleware, progressController.markLessonComplete)
router.patch('/:courseId/watched', authMiddleware, progressController.updateWatchedSeconds)
router.get('/overview', authMiddleware, progressController.getOverview)

export default router
