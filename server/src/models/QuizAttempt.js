import mongoose from 'mongoose'

const quizAttemptSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    quizId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Quiz',
      required: true,
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    answers: [
      {
        questionId: mongoose.Schema.Types.ObjectId,
        selectedOptionIndex: Number,
      },
    ],
    score: { type: Number, default: 0 },
    percentage: { type: Number, default: 0, min: 0, max: 100 },
    passed: { type: Boolean, default: false },
    submittedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
)

quizAttemptSchema.index({ userId: 1, quizId: 1 })
quizAttemptSchema.index({ userId: 1 })
quizAttemptSchema.index({ courseId: 1 })

export default mongoose.model('QuizAttempt', quizAttemptSchema)
