import { Router } from 'express'
import * as enrollmentController from '../controllers/enrollmentController.js'
import { authMiddleware } from '../middleware/authMiddleware.js'

const router = Router()

router.post('/', authMiddleware, enrollmentController.enroll)
router.get('/my', authMiddleware, enrollmentController.myEnrollments)
router.get('/:courseId', authMiddleware, enrollmentController.getEnrollment)

export default router
