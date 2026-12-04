# API Documentation

Base URL: `http://localhost:5000/api`

All JSON responses follow `{ success, status, data/message }`. Errors return `{ success:false, status, message }`.

## Authentication

### POST /api/auth/register
Body: `{ name, email, password, role? }`
Creates user, hashes password, sets HTTP-only cookie, returns user.
Errors: missing fields, weak password (<8), duplicate email.

### POST /api/auth/login
Body: `{ email, password }`
Verifies credentials, sets cookie, returns user.
Errors: invalid email/password (401).

### POST /api/auth/logout
Clears cookie. Returns `{ success:true, message:'Logged out' }`.

### GET /api/auth/me
Returns current authenticated user (cookie verified).
Requires: valid JWT cookie.

## Users

### GET /api/users/me
Get profile (excludes passwordHash).

### PUT /api/users/me/profile
Body: `{ name, learningLevel, learningGoal }`

### PUT /api/users/me/interests
Body: `{ interests: [string] }`

### PUT /api/users/me/skills
Body: `{ currentSkills: [string], targetSkills: [string] }`

## Courses

### GET /api/courses
Query: page, limit, search, category, level, skill, sort
Returns `{ courses, pagination { page, limit, total, pages } }`.
Filters: status=published only.

### GET /api/courses/:courseId
Returns full course with modules/lessons. Logs `view` interaction if authenticated.
Errors: not found (404), unpublished (403).

### POST /api/courses (instructor/admin)
Create course. Body matches Course schema.

### PATCH /api/courses/:courseId (instructor/admin)
Update own course. Errors: not found, not authorized (403).

### DELETE /api/courses/:courseId (instructor/admin)
Delete own course.

### PATCH /api/courses/:courseId/publish (instructor/admin)
Body: `{ status: 'published'|'draft' }`.

### GET /api/courses/instructor/my (instructor/admin)
List courses owned by instructor.

## Enrollment

### POST /api/enrollments
Body: `{ courseId }`
Enrolls user, prevents duplicate (400), creates progress record, logs `enroll` interaction, increments totalEnrollments.

### GET /api/enrollments/my
List user's enrollments with populated course.

### GET /api/enrollments/:courseId
Get enrollment for a course (404 if none).

## Progress

### GET /api/progress/:courseId
Returns course progress: totalLessons, completedLessons, progressPercentage, totalWatchedSeconds, lastAccessedLessonId.

### PATCH /api/progress/:courseId/lessons/:lessonId
Mark lesson complete. Prevents duplicate (400). Updates progress, logs watch/complete interaction, marks enrollment completed at 100%.

### PATCH /api/progress/:courseId/watched
Body: `{ seconds, lessonId? }`
Accumulates watched seconds.

### GET /api/progress/overview
Returns totalEnrolled, completedCourses, inProgressCourses, completedLessons, totalWatchedSeconds, totalLearningHours.

## Quizzes

### GET /api/quizzes/:quizId
Returns quiz with questions (correctAnswerIndex excluded).

### POST /api/quizzes/:quizId/attempts
Body: `{ answers: [{ questionId, selectedOptionIndex }] }`
Evaluates server-side, returns score, percentage, passed, per-question explanations. Stores attempt. Logs `quiz` interaction.

### GET /api/quizzes/:quizId/attempts/my
List user's attempts for a quiz.

## Recommendations

### GET /api/recommendations/home
Returns sections: recommended-for-you, because-you-watched, improve-your-skills, popular-among-similar-learners.

### GET /api/recommendations/because-you-watched/:courseId
Returns courses related to the given course (content similarity), excluding enrolled.

### GET /api/recommendations/skill-gap
Returns courses teaching user's missing target skills.

## Dashboard

### GET /api/dashboard/stats
Returns enrolled/completed/in-progress counts, lessons, hours.

### GET /api/dashboard/activity
Returns weekly enrollment counts + course/user totals.

### GET /api/dashboard/health
Returns `{ success:true, status:'ok', timestamp }`.
