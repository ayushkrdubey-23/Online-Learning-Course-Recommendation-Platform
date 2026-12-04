# Database Schema

MongoDB Atlas database: `online_learning_platform`

## Collections

### User
| Field | Type | Notes |
|---|---|---|
| name | String | required |
| email | String | unique, lowercase, indexed |
| passwordHash | String | required, select:false (never returned) |
| role | String | learner/instructor/admin, default learner |
| interests | [String] | |
| currentSkills | [String] | |
| targetSkills | [String] | |
| learningLevel | String | beginner/intermediate/advanced |
| learningGoal | String | |
| profileCompleted | Boolean | default false |
| createdAt/updatedAt | Date | timestamps |

Indexes: email (unique)

### Course
| Field | Type | Notes |
|---|---|---|
| title | String | required |
| slug | String | unique, indexed |
| shortDescription | String | |
| description | String | required |
| category | String | indexed |
| tags | [String] | |
| skillsTaught | [String] | |
| prerequisites | String | |
| level | String | beginner/intermediate/advanced |
| duration | Number | hours |
| thumbnailUrl | String | |
| instructorId | ObjectId | ref User, indexed |
| modules | [subdoc] | title, description, lessons |
| status | String | draft/published, default draft |
| rating | Number | 0-5 |
| totalEnrollments | Number | default 0 |
| createdAt/updatedAt | Date | timestamps |

Module subdoc: title, description, order, lessons[]
Lesson subdoc: title, description, videoUrl, duration, resources[], order, _id

Indexes: title+description (text), category, level, status, instructorId, slug (unique)

### Enrollment
| Field | Type | Notes |
|---|---|---|
| userId | ObjectId | ref User, indexed |
| courseId | ObjectId | ref Course, indexed |
| status | String | enrolled/completed |
| enrolledAt | Date | default now |
| completedAt | Date | |

Indexes: {userId, courseId} unique (compound), userId, courseId

### Progress
| Field | Type | Notes |
|---|---|---|
| userId | ObjectId | ref User, indexed |
| courseId | ObjectId | ref Course, indexed |
| completedLessonIds | [ObjectId] | |
| lastAccessedLessonId | ObjectId | |
| totalWatchedSeconds | Number | default 0 |
| progressPercentage | Number | 0-100, backend-calculated |
| updatedAt | Date | timestamps |

Indexes: {userId, courseId} unique, userId

Progress calculated server-side from actual published lesson count; manual percentages ignored.

### Quiz
| Field | Type | Notes |
|---|---|---|
| courseId | ObjectId | ref Course |
| lessonId | ObjectId | ref Course.modules.lessons |
| title | String | required |
| description | String | |
| questions | [subdoc] | question, options[], correctAnswerIndex, explanation |
| marks | Number | default 0 |
| passingPercentage | Number | 0-100, default 60 |
| createdAt/updatedAt | Date | timestamps |

Question subdoc: question, options[], correctAnswerIndex, explanation, _id

Learner-facing responses exclude correctAnswerIndex.

### QuizAttempt
| Field | Type | Notes |
|---|---|---|
| userId | ObjectId | ref User |
| quizId | ObjectId | ref Quiz |
| courseId | ObjectId | ref Course |
| answers | [subdoc] | questionId, selectedOptionIndex, isCorrect |
| score | Number | |
| percentage | Number | 0-100 |
| passed | Boolean | |
| submittedAt | Date | default now |

Indexes: {userId, quizId}, userId, courseId

### CourseInteraction
| Field | Type | Notes |
|---|---|---|
| userId | ObjectId | ref User |
| courseId | ObjectId | ref Course |
| interactionType | String | view/watch/enroll/complete/quiz/rate |
| interactionWeight | Number | default 1 |
| createdAt | Date | default now |

Indexes: {userId, courseId}, userId, interactionType

Used as input to collaborative filtering.
