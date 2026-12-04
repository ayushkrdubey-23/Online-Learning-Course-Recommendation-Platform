# Online Learning & Course Recommendation Platform

A full-stack online learning platform with a hybrid recommendation engine, built with the MERN stack (React + Vite + Tailwind CSS 4, Node.js + Express, MongoDB/Mongoose).

## Problem Statement

Learners struggle to discover courses aligned with their interests, current skills, and target skills. Existing platforms offer generic catalogs without personalization. This project addresses that with a functional hybrid recommendation system (content-based + collaborative + skill-gap) plus full learner/instructor/admin workflows.

## Objectives

- Secure registration/login with JWT HTTP-only cookies and bcryptjs hashing
- Learner profile/onboarding (interests, skills, goals)
- Course browse, search, filter, sort, paginate
- Course enrollment and duplicate prevention
- Lesson playback, completion tracking, progress percentages
- Quiz system with server-side evaluation
- Hybrid course recommendations (content, collaborative, skill-gap)
- Learner dashboard with database-driven stats
- Instructor course management (create/edit/publish)
- Role-based authorization (learner, instructor, admin)

## Main Features

- Authentication: register, login, logout, session restore, role-based middleware
- Users: profile, interests, skills, goals persistence
- Courses: list/search/filter/sort/paginate, details, create/edit/publish (instructor)
- Enrollment: enroll, prevent duplicates, my enrollments
- Progress: mark lesson complete, watched seconds, course completion %, overview
- Quizzes: MCQ, submit, backend evaluation, score/explanations, attempt history
- Recommendations: home, because-you-watched, skill-gap, similar learners
- Dashboard: enrolled/completed/in-progress, learning hours, activity chart
- My Learning: enrolled/in-progress/completed courses
- Progress page: Recharts analytics with backend data
- Profile: update personal and learning preferences

## User Roles

- **Learner**: register/login, update profile, select interests/skills, browse/enroll, watch lessons, quizzes, progress, recommendations
- **Instructor**: login, create/edit own courses, modules/lessons/quizzes, publish/unpublish, view own courses
- **Admin**: application-level data, manage published content, instructor/course administration

## Tech Stack

- Frontend: React.js, Vite, JavaScript ES Modules, React Router, Tailwind CSS 4, Axios, Lucide React, Recharts, React Context API
- Backend: Node.js, Express.js, ES Modules, REST APIs, Mongoose ODM
- Database: MongoDB Atlas (Mongoose schemas, indexes, ObjectId refs)
- Auth: JWT, bcryptjs, HTTP-only cookies, cookie-parser, CORS credentials, Helmet, express-rate-limit, express-validator, dotenv
- Testing: Node built-in test runner, Vitest (frontend)

## Application Architecture

```
client/  -> React SPA (Vite) on http://localhost:5173
server/  -> Express REST API on http://localhost:5000
MongoDB  -> Atlas cloud database
```

The frontend calls backend APIs via Axios with `withCredentials: true`. Auth tokens are HTTP-only cookies (never localStorage).

## Database Schema

Collections: User, Course, Enrollment, Progress, Quiz, QuizAttempt, CourseInteraction.

- User: name, email(unique), passwordHash, role, interests, currentSkills, targetSkills, learningLevel, learningGoal, profileCompleted
- Course: title, slug(unique), description, category, tags, skillsTaught, level, duration, thumbnailUrl, instructorId, modules(subdocs with lessons), status, rating, totalEnrollments
- Enrollment: userId, courseId, status, enrolledAt, completedAt (compound unique index userId+courseId)
- Progress: userId, courseId, completedLessonIds, lastAccessedLessonId, totalWatchedSeconds, progressPercentage (unique index userId+courseId)
- Quiz: courseId, lessonId, title, questions (correctAnswerIndex excluded from learner responses)
- QuizAttempt: userId, quizId, courseId, answers, score, percentage, passed, submittedAt
- CourseInteraction: userId, courseId, interactionType (view/watch/enroll/complete/quiz/rate), interactionWeight

## Recommendation Algorithm

Hybrid formula: **R = 0.55·C + 0.30·CF + 0.15·S**

- **C (Content-based)**: Weighted tag/Jaccard overlap of user interests/skills vs course category/tags/skillsTaught, TF-IDF normalized to 0–100
- **CF (Collaborative)**: Cosine similarity on weighted interaction vectors between learners; sparse-data fallback
- **S (Skill-gap)**: Fraction of user's missing target skills taught by a course

When collaborative data is unavailable, weights redistribute (C: 0.70, CF: 0.00, S: 0.30). Enrolled/completed/draft courses excluded. Every recommendation includes explainable reasons.

## API Endpoints

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | /api/auth/register | Register | No |
| POST | /api/auth/login | Login | No |
| POST | /api/auth/logout | Logout | No |
| GET | /api/auth/me | Current user | Yes |
| GET | /api/users/me | Profile | Yes |
| PUT | /api/users/me/profile | Update profile | Yes |
| PUT | /api/users/me/interests | Update interests | Yes |
| PUT | /api/users/me/skills | Update skills | Yes |
| GET | /api/courses | List courses (search/filter/sort/paginate) | No |
| GET | /api/courses/:id | Course details | Yes* |
| POST | /api/courses | Create course | Instructor/Admin |
| PATCH | /api/courses/:id | Edit course | Instructor/Admin |
| DELETE | /api/courses/:id | Delete course | Instructor/Admin |
| PATCH | /api/courses/:id/publish | Publish/unpublish | Instructor/Admin |
| GET | /api/courses/instructor/my | Instructor courses | Instructor/Admin |
| POST | /api/enrollments | Enroll | Yes |
| GET | /api/enrollments/my | My enrollments | Yes |
| GET | /api/enrollments/:id | Enrollment detail | Yes |
| GET | /api/progress/:id | Course progress | Yes |
| PATCH | /api/progress/:id/lessons/:lid | Mark lesson complete | Yes |
| PATCH | /api/progress/:id/watched | Update watched seconds | Yes |
| GET | /api/progress/overview | Progress overview | Yes |
| GET | /api/quizzes/:id | Quiz (no answers) | Yes |
| POST | /api/quizzes/:id/attempts | Submit quiz | Yes |
| GET | /api/quizzes/:id/attempts/my | My attempts | Yes |
| GET | /api/recommendations/home | Home recommendations | Yes |
| GET | /api/recommendations/because-you-watched/:id | Related courses | Yes |
| GET | /api/recommendations/skill-gap | Skill-gap recs | Yes |
| GET | /api/dashboard/stats | Dashboard stats | Yes |
| GET | /api/dashboard/activity | Weekly activity | Yes |
| GET | /api/dashboard/health | Health | No |

\* `getCourse` is publicly readable; interaction logging requires auth.

## Folder Structure

```
Online-Learning-Course-Recommendation-Platform/
├── client/          # React + Vite frontend
├── server/          # Express + Mongoose backend
├── docs/            # Documentation
├── package.json     # Root scripts (concurrently)
├── .gitignore
└── README.md
```

## Installation & Environment

1. Install root deps: `npm install` (installs concurrently)
2. Install client: `cd client && npm install`
3. Install server: `cd server && npm install`
4. Configure MongoDB Atlas cluster
5. Copy `server/.env.example` → `server/.env` and `client/.env.example` → `client/.env`; fill values
6. Seed: `npm run seed`
7. Backend: `npm run dev:server`
8. Frontend: `npm run dev:client`
9. Combined: `npm run dev`
10. Build: `npm run build`
11. Tests: `npm run test`

## Environment Variables

`server/.env`:
- PORT=5000
- NODE_ENV=development
- CLIENT_URL=http://localhost:5173
- MONGODB_URI=<your Atlas URI>
- JWT_SECRET=<secure random secret>
- JWT_EXPIRES_IN=7d
- COOKIE_NAME=olcp_token

`client/.env`:
- VITE_API_URL=http://localhost:5000/api

## Demo Credentials (development only)

Learner: learner@demo.com / Learn123!
Instructor: instructor@demo.com / Teach123!

## Testing

Backend: `npm run test` (Node test runner) — 11 tests pass.
Frontend build: `npm run build` — succeeds.

## Security

- HTTP-only cookies (no localStorage token)
- bcryptjs password hashing (12 rounds)
- JWT with expiration
- CORS restricted to CLIENT_URL with credentials
- Helmet, rate limiting on auth, input validation (express-validator)
- Role-based middleware; quiz answers never sent to client

## Future Improvements

- Video resume/remember position
- Certificates on course completion
- Instructor analytics & earnings
- Payment integration
- Real video hosting (not sample URLs)
- More recommendation signals (ratings, reviews)
