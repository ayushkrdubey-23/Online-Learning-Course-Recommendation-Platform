import { Router } from 'express'
import * as courseController from '../controllers/courseController.js'
import { authMiddleware, roleMiddleware } from '../middleware/authMiddleware.js'

const router = Router()

router.get('/', courseController.listCourses)
router.get('/:courseId', courseController.getCourse)
router.post('/', authMiddleware, roleMiddleware('instructor', 'admin'), courseController.createCourse)
router.patch('/:courseId', authMiddleware, roleMiddleware('instructor', 'admin'), courseController.updateCourse)
router.delete('/:courseId', authMiddleware, roleMiddleware('instructor', 'admin'), courseController.deleteCourse)
router.patch('/:courseId/publish', authMiddleware, roleMiddleware('instructor', 'admin'), courseController.publishCourse)
router.get('/instructor/my', authMiddleware, roleMiddleware('instructor', 'admin'), courseController.getInstructorCourses)

export default router
