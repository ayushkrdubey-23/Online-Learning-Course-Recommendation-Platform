import "../config/dns.js";
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import { connectDB, disconnectDB } from '../config/db.js'
import User from '../models/User.js'
import Course from '../models/Course.js'
import Enrollment from '../models/Enrollment.js'
import Progress from '../models/Progress.js'
import Quiz from '../models/Quiz.js'
import QuizAttempt from '../models/QuizAttempt.js'
import CourseInteraction from '../models/CourseInteraction.js'
import {
  DEMO_LEARNER,
  DEMO_INSTRUCTOR,
  COURSES,
  hashPassword,
} from './seedData.js'

dotenv.config()

const SYNTHETIC_LEARNERS = [
  {
    name: 'Alice Chen',
    email: 'alice@example.com',
    password: 'Pass123!',
    role: 'learner',
    interests: ['Web Development', 'Artificial Intelligence'],
    currentSkills: ['HTML', 'CSS', 'JavaScript', 'React'],
    targetSkills: ['Node.js', 'Python'],
    learningLevel: 'intermediate',
    learningGoal: 'Full-stack developer',
  },
  {
    name: 'Bob Martin',
    email: 'bob@example.com',
    password: 'Pass123!',
    role: 'learner',
    interests: ['Data Science', 'Cybersecurity'],
    currentSkills: ['Python', 'SQL'],
    targetSkills: ['Machine Learning', 'Cybersecurity'],
    learningLevel: 'beginner',
    learningGoal: 'Data analyst',
  },
  {
    name: 'Carol Diaz',
    email: 'carol@example.com',
    password: 'Pass123!',
    role: 'learner',
    interests: ['Web Development', 'Cloud Computing'],
    currentSkills: ['JavaScript', 'React'],
    targetSkills: ['Node.js', 'Cloud Computing'],
    learningLevel: 'intermediate',
    learningGoal: 'Cloud engineer',
  },
  {
    name: 'David Kim',
    email: 'david@example.com',
    password: 'Pass123!',
    role: 'learner',
    interests: ['Artificial Intelligence'],
    currentSkills: ['Python'],
    targetSkills: ['Machine Learning', 'Deep Learning'],
    learningLevel: 'advanced',
    learningGoal: 'AI engineer',
  },
]

const seed = async () => {
  await connectDB()

  const hashedLearner = await hashPassword(DEMO_LEARNER.password)
  const hashedInstructor = await hashPassword(DEMO_INSTRUCTOR.password)

  const demoLearner = await User.findOneAndUpdate(
    { email: DEMO_LEARNER.email },
    {
      $set: {
        name: DEMO_LEARNER.name,
        role: DEMO_LEARNER.role,
        passwordHash: hashedLearner,
        interests: DEMO_LEARNER.interests,
        currentSkills: DEMO_LEARNER.currentSkills,
        targetSkills: DEMO_LEARNER.targetSkills,
        learningLevel: DEMO_LEARNER.learningLevel,
        learningGoal: DEMO_LEARNER.learningGoal,
        profileCompleted: true,
      },
    },
    { upsert: true, returnDocument: 'after' }
  )

  const demoInstructor = await User.findOneAndUpdate(
    { email: DEMO_INSTRUCTOR.email },
    {
      $set: {
        name: DEMO_INSTRUCTOR.name,
        role: DEMO_INSTRUCTOR.role,
        passwordHash: hashedInstructor,
      },
    },
    { upsert: true, returnDocument: 'after' }
  )

  const syntheticUsers = []
  for (const data of SYNTHETIC_LEARNERS) {
    const hash = await hashPassword(data.password)
    const u = await User.findOneAndUpdate(
      { email: data.email },
      {
        $set: {
          name: data.name,
          role: data.role,
          passwordHash: hash,
          interests: data.interests,
          currentSkills: data.currentSkills,
          targetSkills: data.targetSkills,
          learningLevel: data.learningLevel,
          learningGoal: data.learningGoal,
          profileCompleted: true,
        },
      },
      { upsert: true, returnDocument: 'after' }
    )
    syntheticUsers.push(u)
  }

  const allLearners = [demoLearner, ...syntheticUsers]

  const instructorId = demoInstructor._id

    for (const courseData of COURSES) {
    const base = {
      title: courseData.title,
      slug: courseData.slug,
      shortDescription: courseData.shortDescription,
      description: courseData.description,
      category: courseData.category,
      tags: courseData.tags,
      skillsTaught: courseData.skillsTaught,
      prerequisites: courseData.prerequisites,
      level: courseData.level,
      duration: courseData.duration,
      thumbnailUrl: courseData.thumbnailUrl,
      instructorId,
      status: courseData.status,
      rating: 4.5,
      totalEnrollments: 0,
    }

    // Preserve existing lesson IDs when reseeding.
    const existingCourse = await Course.findOne({
      slug: courseData.slug,
    })
      .select("_id modules")
      .lean()

    const update = { $set: base }

    const hasLessons = Array.isArray(existingCourse?.modules) &&
      existingCourse.modules.some(
        (module) => Array.isArray(module.lessons) && module.lessons.length > 0
      )

    // Repair previously seeded courses that were missing modules.
    if (!hasLessons) {
      update.$set.modules = courseData.modules || []
    }

    await Course.findOneAndUpdate(
      { slug: courseData.slug },
      update,
      { upsert: true, returnDocument: "after" }
    )
  }

  const courses = await Course.find({ status: 'published' }).lean()

  const webDevCourse = courses.find((c) => c.title === 'Complete Web Development Bootcamp')
  const reactCourse = courses.find((c) => c.title === 'React.js from Scratch')
  const pythonCourse = courses.find((c) => c.title === 'Python for Data Science')

  if (webDevCourse) {
    await Enrollment.findOneAndUpdate(
      { userId: demoLearner._id, courseId: webDevCourse._id },
      { $set: { status: 'enrolled' } },
      { upsert: true, returnDocument: 'after' }
    )
    await Progress.findOneAndUpdate(
      { userId: demoLearner._id, courseId: webDevCourse._id },
      { $set: { completedLessonIds: [], totalWatchedSeconds: 600, progressPercentage: 0 } },
      { upsert: true, returnDocument: 'after' }
    )
  }

  if (reactCourse) {
    await Enrollment.findOneAndUpdate(
      { userId: demoLearner._id, courseId: reactCourse._id },
      { $set: { status: 'completed', completedAt: new Date() } },
      { upsert: true, returnDocument: 'after' }
    )
    await Progress.findOneAndUpdate(
      { userId: demoLearner._id, courseId: reactCourse._id },
      { $set: { completedLessonIds: [], totalWatchedSeconds: 1800, progressPercentage: 100 } },
      { upsert: true, returnDocument: 'after' }
    )
  }

  const interactionRecords = []
  for (const learner of allLearners) {
    for (const course of courses) {
      const weight = Math.floor(Math.random() * 3) + 1
      interactionRecords.push({
        userId: learner._id,
        courseId: course._id,
        interactionType: 'view',
        interactionWeight: weight,
      })
    }
  }

  if (webDevCourse) {
    interactionRecords.push({
      userId: demoLearner._id,
      courseId: webDevCourse._id,
      interactionType: 'watch',
      interactionWeight: 3,
    })
    interactionRecords.push({
      userId: demoLearner._id,
      courseId: webDevCourse._id,
      interactionType: 'enroll',
      interactionWeight: 5,
    })
  }
  if (reactCourse) {
    interactionRecords.push({
      userId: demoLearner._id,
      courseId: reactCourse._id,
      interactionType: 'complete',
      interactionWeight: 5,
    })
  }
  for (const learner of syntheticUsers) {
    if (webDevCourse) {
      interactionRecords.push({ userId: learner._id, courseId: webDevCourse._id, interactionType: 'enroll', interactionWeight: 5 })
    }
    if (pythonCourse) {
      interactionRecords.push({ userId: learner._id, courseId: pythonCourse._id, interactionType: 'enroll', interactionWeight: 5 })
    }
  }

  await CourseInteraction.deleteMany({ userId: { $in: allLearners.map((learner) => learner._id) } })
  if (interactionRecords.length) await CourseInteraction.insertMany(interactionRecords, { ordered: false })

  if (webDevCourse) {
    const firstLesson = webDevCourse?.modules?.[0]?.lessons?.[0]

    if (!firstLesson?._id) {
      throw new Error(
        "Web Development course has no valid lessons. Check seedData.js."
      )
    }

    const lessonId = firstLesson._id
    await Progress.findOneAndUpdate(
      { userId: demoLearner._id, courseId: webDevCourse._id },
      { $addToSet: { completedLessonIds: lessonId }, lastAccessedLessonId: lessonId },
      { upsert: true }
    )
  }

  console.log('Seed completed successfully')
  console.log(`Learner: ${DEMO_LEARNER.email} / ${DEMO_LEARNER.password}`)
  console.log(`Instructor: ${DEMO_INSTRUCTOR.email} / ${DEMO_INSTRUCTOR.password}`)
  console.log(`Courses seeded: ${COURSES.length}`)

  await disconnectDB()
  process.exit(0)
}

seed().catch((err) => {
  console.error('Seed failed:', err.message)
  process.exit(1)
})
