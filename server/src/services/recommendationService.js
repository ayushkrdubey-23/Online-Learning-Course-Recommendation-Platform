import Course from '../models/Course.js'
import User from '../models/User.js'
import CourseInteraction from '../models/CourseInteraction.js'

export const normalize = (value, min, max) => {
  if (max === min) return 0
  return ((value - min) / (max - min)) * 100
}

export const jaccard = (a, b) => {
  const setA = new Set((a || []).map((x) => String(x).toLowerCase()))
  const setB = new Set((b || []).map((x) => String(x).toLowerCase()))
  if (setA.size === 0 && setB.size === 0) return 0
  const intersection = new Set([...setA].filter((x) => setB.has(x))).size
  const union = new Set([...setA, ...setB]).size
  return intersection / union
}

const courseToText = (course) =>
  [
    course.category,
    ...(course.tags || []),
    ...(course.skillsTaught || []),
  ]
    .filter(Boolean)
    .map((x) => String(x).toLowerCase())

export const getRecommendations = async (userId, limit = 10) => {
  const user = await User.findById(userId).lean()
  if (!user) return { recommendations: [], reason: 'User not found' }

  const interests = new Set((user.interests || []).map((x) => String(x).toLowerCase()))
  const currentSkills = new Set((user.currentSkills || []).map((x) => String(x).toLowerCase()))
  const targetSkills = new Set((user.targetSkills || []).map((x) => String(x).toLowerCase()))

  const courses = await Course.find({ status: 'published' }).lean()
  if (courses.length === 0) {
    return { recommendations: [], reason: 'No published courses available' }
  }

  const enrolledCourseIds = new Set(
    (await CourseInteraction.find({ userId }).distinct('courseId'))
  )

  const allCoursesText = courses.map((c) => courseToText(c))
  const allTokens = new Set(allCoursesText.flat())
  const idf = {}
  for (const token of allTokens) {
    const df = allCoursesText.filter((t) => t.includes(token)).length
    idf[token] = Math.log(courses.length / df) + 1
  }

  const contentScores = {}
  for (const course of courses) {
    const tokens = courseToText(course)
    if (tokens.length === 0) {
      contentScores[course._id.toString()] = 0
      continue
    }
    let score = 0
    let matches = 0
    for (const token of tokens) {
      const t = token.toLowerCase()
      let weight = 0
      if (interests.has(t)) weight += 1
      if (currentSkills.has(t)) weight += 0.5
      if (targetSkills.has(t)) weight += 1.5
      score += weight * (idf[t] || 1)
      if (weight > 0) matches++
    }
    contentScores[course._id.toString()] = matches > 0 ? score / tokens.length : 0
  }

  const contentValues = Object.values(contentScores)
  const cMin = Math.min(...contentValues)
  const cMax = Math.max(...contentValues)

  const interactions = await CourseInteraction.find({}).lean()
  const userCourseMatrix = {}
  for (const interaction of interactions) {
    const uid = interaction.userId.toString()
    const cid = interaction.courseId.toString()
    userCourseMatrix[uid] = userCourseMatrix[uid] || {}
    userCourseMatrix[uid][cid] = (userCourseMatrix[uid][cid] || 0) + interaction.interactionWeight
  }

  const targetVector = userCourseMatrix[userId] || {}
  const collaborativeScores = {}
  if (Object.keys(userCourseMatrix).length > 1) {
    const targetKeys = Object.keys(targetVector)
    const targetNorm = Math.sqrt(Object.values(targetVector).reduce((sum, v) => sum + v * v, 0))
    for (const [uid, vector] of Object.entries(userCourseMatrix)) {
      if (uid === userId) continue
      const shared = new Set([...Object.keys(targetVector), ...Object.keys(vector)])
      let dot = 0
      let normB = 0
      for (const key of shared) {
        dot += (targetVector[key] || 0) * (vector[key] || 0)
        normB += (vector[key] || 0) ** 2
      }
      const normA = targetNorm
      const sim = normA === 0 || normB === 0 ? 0 : dot / (normA * Math.sqrt(normB))
      if (sim > 0) {
        for (const [cid, weight] of Object.entries(vector)) {
          if (!targetVector[cid]) {
            collaborativeScores[cid] = (collaborativeScores[cid] || 0) + sim * weight
          }
        }
      }
    }
  }

  const cfValues = Object.values(collaborativeScores)
  const cfMin = cfValues.length ? Math.min(...cfValues) : 0
  const cfMax = cfValues.length ? Math.max(...cfValues) : 0

  const skillGapScores = {}
  const missingSkills = [...targetSkills].filter((s) => !currentSkills.has(s))
  for (const course of courses) {
    const taught = new Set((course.skillsTaught || []).map((x) => String(x).toLowerCase()))
    const matched = missingSkills.filter((s) => taught.has(s)).length
    skillGapScores[course._id.toString()] = missingSkills.length
      ? matched / missingSkills.length
      : 0
  }

  const sgValues = Object.values(skillGapScores)
  const sgMin = Math.min(...sgValues)
  const sgMax = Math.max(...sgValues)

  const recommendations = []
  for (const course of courses) {
    const cid = course._id.toString()
    if (enrolledCourseIds.has(cid)) continue
    if (course.status !== 'published') continue

    const C = normalize(contentScores[cid] || 0, cMin, cMax)
    const CF = normalize(collaborativeScores[cid] || 0, cfMin, cfMax)
    const S = normalize(skillGapScores[cid] || 0, sgMin, sgMax)

    let activeWeights = { C: 0.55, CF: 0.30, S: 0.15 }
    if (cfMax === cfMin || Object.keys(userCourseMatrix).length <= 1) {
      activeWeights = { C: 0.70, CF: 0.00, S: 0.30 }
    }

    const R = activeWeights.C * C + activeWeights.CF * CF + activeWeights.S * S

    const reasons = []
    const cTokens = courseToText(course)
    if (cTokens.some((t) => interests.has(t.toLowerCase()))) {
      reasons.push(`Matches your ${course.category} interest`)
    }
    const missingTaught = missingSkills.filter((s) =>
      new Set((course.skillsTaught || []).map((x) => String(x).toLowerCase())).has(s)
    )
    if (missingTaught.length > 0) {
      reasons.push(`Covers your target skill${missingTaught.length > 1 ? 's' : ''}: ${missingTaught.join(', ')}`)
    }
    if (CF > 0) {
      reasons.push('Popular among learners with similar interests')
    }
    if (reasons.length === 0) {
      reasons.push('Recommended based on your learning profile')
    }

    recommendations.push({
      course,
      score: Math.round(R * 100) / 100,
      reasons,
      components: { content: Math.round(C), collaborative: Math.round(CF), skillGap: Math.round(S) },
    })
  }

  recommendations.sort((a, b) => b.score - a.score)
  return { recommendations: recommendations.slice(0, limit), total: recommendations.length }
}

export const getBecauseYouWatched = async (courseId, userId, limit = 8) => {
  const course = await Course.findById(courseId).lean()
  if (!course) return { recommendations: [], reason: 'Course not found' }

  const tokens = new Set(courseToText(course))
  const courses = await Course.find({
    _id: { $ne: courseId },
    status: 'published',
  }).lean()

  const enrolled = new Set(
    (await CourseInteraction.find({ userId }).distinct('courseId')).map((x) => x.toString())
  )

  const scored = courses
    .map((c) => {
      const cTokens = new Set(courseToText(c))
      const intersection = new Set([...tokens].filter((t) => cTokens.has(t))).size
      const union = new Set([...tokens, ...cTokens]).size
      const similarity = union === 0 ? 0 : intersection / union
      return { course: c, score: similarity }
    })
    .filter((x) => !enrolled.has(x.course._id.toString()) && x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => ({
      course: x.course,
      score: Math.round(x.score * 100),
      reasons: [`Related to "${course.title}" you watched`],
    }))

  return {
    recommendations: scored,
    sourceCourse: course,
    reason: scored.length === 0 ? 'No related courses found' : '',
  }
}

export const getSkillGapRecommendations = async (userId, limit = 10) => {
  const user = await User.findById(userId).lean()
  if (!user) return { recommendations: [], reason: 'User not found' }

  const currentSkills = new Set((user.currentSkills || []).map((x) => String(x).toLowerCase()))
  const targetSkills = new Set((user.targetSkills || []).map((x) => String(x).toLowerCase()))
  const missingSkills = [...targetSkills].filter((s) => !currentSkills.has(s))

  if (missingSkills.length === 0) {
    return {
      recommendations: [],
      reason: 'No missing skills - you have covered all your target skills',
      missingSkills: [],
    }
  }

  const enrolled = new Set(
    (await CourseInteraction.find({ userId }).distinct('courseId')).map((x) => x.toString())
  )

  const courses = await Course.find({ status: 'published' }).lean()

  const scored = courses
    .map((c) => {
      const taught = new Set((c.skillsTaught || []).map((x) => String(x).toLowerCase()))
      const matched = missingSkills.filter((s) => taught.has(s))
      const relevance = matched.length / missingSkills.length
      return { course: c, relevance, matched }
    })
    .filter((x) => !enrolled.has(x.course._id.toString()) && x.relevance > 0)
    .sort((a, b) => b.relevance - a.relevance)
    .slice(0, limit)
    .map((x) => ({
      course: x.course,
      score: Math.round(x.relevance * 100),
      reasons: [
        `Teaches your missing skill${x.matched.length > 1 ? 's' : ''}: ${x.matched.join(', ')}`,
      ],
    }))

  return {
    recommendations: scored,
    missingSkills,
    reason: scored.length === 0 ? 'No courses found for your missing skills' : '',
  }
}

export const logInteraction = async (userId, courseId, interactionType, interactionWeight = 1) => {
  await CourseInteraction.create({
    userId,
    courseId,
    interactionType,
    interactionWeight,
  })
}
