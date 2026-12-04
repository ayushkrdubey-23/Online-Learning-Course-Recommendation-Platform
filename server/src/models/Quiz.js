import mongoose from 'mongoose'

const questionSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, trim: true },
    options: [{ type: String, required: true, trim: true }],
    correctAnswerIndex: { type: Number, required: true },
    explanation: { type: String, trim: true },
  },
  { _id: true }
)

const quizSchema = new mongoose.Schema(
  {
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    lessonId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course.modules.lessons',
    },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    questions: [questionSchema],
    marks: { type: Number, default: 0 },
    passingPercentage: { type: Number, default: 60, min: 0, max: 100 },
  },
  { timestamps: true }
)

quizSchema.index({ courseId: 1 })
quizSchema.index({ lessonId: 1 })

export default mongoose.model('Quiz', quizSchema)
