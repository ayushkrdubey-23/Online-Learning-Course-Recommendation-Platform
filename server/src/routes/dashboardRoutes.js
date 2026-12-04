import { Router } from 'express'
import * as dashboardController from '../controllers/dashboardController.js'
import { authMiddleware } from '../middleware/authMiddleware.js'

const router = Router()

router.get('/stats', authMiddleware, dashboardController.stats)
router.get('/activity', authMiddleware, dashboardController.activity)
router.get('/health', dashboardController.health)

export default router
