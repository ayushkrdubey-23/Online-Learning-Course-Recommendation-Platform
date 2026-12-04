import Quiz from '../models/Quiz.js'
import QuizAttempt from '../models/QuizAttempt.js'
import Course from '../models/Course.js'
import { asyncHandler } from '../utils/asyncHandler.js'
import { AppError } from '../utils/AppError.js'
import { logInteraction } from '../services/recommendationService.js'

export const getQuiz = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findById(req.params.quizId).lean()
  if (!quiz) throw new AppError('Quiz not found', 404)

  const questions = quiz.questions.map((q) => ({
    _id: q._id,
    question: q.question,
    options: q.options,
  }))

  res.status(200).json({ success: true, data: { quiz: { ...quiz, questions } } })
})

export const submitAttempt = asyncHandler(async (req, res) => {
  const { answers } = req.body
  const userId = req.user.id
  const quiz = await Quiz.findById(req.params.quizId)
  if (!quiz) throw new AppError('Quiz not found', 404)

  if (!Array.isArray(answers)) throw new AppError('Answers are required', 400)

  let score = 0
  const evaluated = quiz.questions.map((q) => {
    const answer = answers.find((a) => a.questionId && String(a.questionId) === String(q._id))
    const selected = answer ? answer.selectedOptionIndex : null
    const correct = selected === q.correctAnswerIndex
    if (correct) score++
    return {
      questionId: q._id,
      selectedOptionIndex: selected,
      correctAnswerIndex: q.correctAnswerIndex,
      isCorrect: correct,
      explanation: q.explanation,
    }
  })

  const percentage = quiz.questions.length
    ? Math.round((score / quiz.questions.length) * 100)
    : 0
  const passed = percentage >= (quiz.passingPercentage || 60)

  const attempt = await QuizAttempt.create({
    userId,
    quizId: req.params.quizId,
    courseId: quiz.courseId,
    answers: evaluated,
    score,
    percentage,
    passed,
  })

  await logInteraction(userId, quiz.courseId.toString(), 'quiz', 2)

  res.status(201).json({
    success: true,
    data: {
      attempt: {
        _id: attempt._id,
        score,
        percentage,
        passed,
        submittedAt: attempt.submittedAt,
      },
      results: evaluated.map((r) => ({
        questionId: r.questionId,
        isCorrect: r.isCorrect,
        explanation: r.explanation,
      })),
    },
  })
})

export const myAttempts = asyncHandler(async (req, res) => {
  const attempts = await QuizAttempt.find({ userId: req.user.id })
    .populate('quizId')
    .sort('-submittedAt')
    .lean()
  res.status(200).json({ success: true, data: { attempts } })
})
