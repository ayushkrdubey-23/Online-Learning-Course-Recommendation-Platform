import { Router } from 'express'
import * as recommendationController from '../controllers/recommendationController.js'
import { authMiddleware } from '../middleware/authMiddleware.js'

const router = Router()

router.get('/home', authMiddleware, recommendationController.home)
router.get('/because-you-watched/:courseId', authMiddleware, recommendationController.becauseYouWatched)
router.get('/skill-gap', authMiddleware, recommendationController.skillGap)

export default router
