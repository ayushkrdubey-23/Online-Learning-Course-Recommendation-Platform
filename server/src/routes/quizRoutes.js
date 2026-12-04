import { Router } from 'express'
import * as quizController from '../controllers/quizController.js'
import { authMiddleware } from '../middleware/authMiddleware.js'

const router = Router()

router.get('/:quizId', authMiddleware, quizController.getQuiz)
router.post('/:quizId/attempts', authMiddleware, quizController.submitAttempt)
router.get('/:quizId/attempts/my', authMiddleware, quizController.myAttempts)

export default router
