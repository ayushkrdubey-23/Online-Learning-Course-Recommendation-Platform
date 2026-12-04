import mongoose from 'mongoose'

const progressSchema = new mongoose.Schema(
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
    completedLessonIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course.lessons' }],
    lastAccessedLessonId: { type: mongoose.Schema.Types.ObjectId },
    totalWatchedSeconds: { type: Number, default: 0 },
    progressPercentage: { type: Number, default: 0, min: 0, max: 100 },
    updatedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
)

progressSchema.index({ userId: 1, courseId: 1 }, { unique: true })
progressSchema.index({ userId: 1 })

export default mongoose.model('Progress', progressSchema)
