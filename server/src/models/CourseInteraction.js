import mongoose from 'mongoose'

const courseInteractionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    interactionType: {
      type: String,
      enum: ['view', 'watch', 'enroll', 'complete', 'quiz', 'rate'],
      required: true,
    },
    interactionWeight: { type: Number, default: 1 },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
)

courseInteractionSchema.index({ userId: 1, courseId: 1 })
courseInteractionSchema.index({ userId: 1 })
courseInteractionSchema.index({ interactionType: 1 })

export default mongoose.model('CourseInteraction', courseInteractionSchema)
