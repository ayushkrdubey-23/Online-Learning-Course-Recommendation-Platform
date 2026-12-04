import mongoose from 'mongoose'

const lessonSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    videoUrl: { type: String, trim: true },
    duration: { type: Number, default: 0 },
    resources: [{ label: String, url: String }],
    order: { type: Number, default: 0 },
  },
  { _id: true, id: false }
)

const moduleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    lessons: [lessonSchema],
    order: { type: Number, default: 0 },
  },
  { _id: true, id: false }
)

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a course title'],
      trim: true,
      maxlength: 200,
    },
    slug: { type: String, unique: true, lowercase: true, trim: true },
    shortDescription: { type: String, trim: true },
    description: { type: String, required: [true, 'Please provide a description'] },
    category: { type: String, required: true, trim: true },
    tags: [{ type: String, trim: true }],
    skillsTaught: [{ type: String, trim: true }],
    prerequisites: { type: String, trim: true },
    level: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner',
    },
    duration: { type: Number, default: 0 },
    thumbnailUrl: { type: String, trim: true },
    instructorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    modules: [moduleSchema],
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'draft',
    },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    totalEnrollments: { type: Number, default: 0 },
  },
  { timestamps: true }
)

courseSchema.index({ title: 'text', description: 'text' })
courseSchema.index({ category: 1 })
courseSchema.index({ level: 1 })
courseSchema.index({ status: 1 })
courseSchema.index({ instructorId: 1 })
courseSchema.index({ slug: 1 }, { unique: true })

export default mongoose.model('Course', courseSchema)
