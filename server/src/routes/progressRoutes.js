import { Router } from 'express'
import * as progressController from '../controllers/progressController.js'
import { authMiddleware } from '../middleware/authMiddleware.js'

const router = Router()

// Static route must come before the dynamic :courseId route.
router.get('/overview', authMiddleware, progressController.getOverview)

router.get('/:courseId', authMiddleware, progressController.getProgress)
router.patch('/:courseId/lessons/:lessonId', authMiddleware, progressController.markLessonComplete)
router.patch('/:courseId/watched', authMiddleware, progressController.updateWatchedSeconds)

export default router