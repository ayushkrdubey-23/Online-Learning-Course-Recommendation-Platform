import { Router } from 'express'
import * as userController from '../controllers/userController.js'
import { authMiddleware } from '../middleware/authMiddleware.js'

const router = Router()

router.get('/me', authMiddleware, userController.getProfile)
router.put('/me/profile', authMiddleware, userController.updateProfile)
router.put('/me/interests', authMiddleware, userController.updateInterests)
router.put('/me/skills', authMiddleware, userController.updateSkills)

export default router
