# Online Learning & Course Recommendation Platform

A complete, production-ready full-stack online learning platform built with the MERN stack (React + Vite + Tailwind CSS 4, Node.js + Express, MongoDB/Mongoose). The platform includes secure authentication, role-based access control, course enrollment, lesson progress tracking, quiz evaluation, and a hybrid course recommendation engine (content-based + collaborative + skill-gap).

[![Node.js](https://img.shields.io/badge/Node.js-24%20LTS-339933?logo=nodedotjs)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev/)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-4EA94B?logo=mongodb)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## Table of Contents

- [Online Learning \& Course Recommendation Platform](#online-learning--course-recommendation-platform)
  - [Table of Contents](#table-of-contents)
  - [Project Overview](#project-overview)
  - [Project Objectives](#project-objectives)
  - [Key Features](#key-features)
  - [Technology Stack](#technology-stack)
    - [Frontend](#frontend)
    - [Backend](#backend)
    - [Database](#database)
    - [Testing](#testing)
  - [System Architecture](#system-architecture)
    - [Data Flow Example (Course Enrollment)](#data-flow-example-course-enrollment)
  - [Complete Project Folder Structure](#complete-project-folder-structure)
  - [Frontend Architecture](#frontend-architecture)
    - [Entry Point](#entry-point)
    - [Routing](#routing)
    - [State Management](#state-management)
    - [API Communication](#api-communication)
    - [Styling](#styling)
  - [Backend Architecture](#backend-architecture)
    - [Entry Point](#entry-point-1)
    - [App Configuration](#app-configuration)
    - [Middleware](#middleware)
    - [Controllers](#controllers)
    - [Services](#services)
    - [Models](#models)
  - [Database Design and Models](#database-design-and-models)
    - [User](#user)
    - [Course](#course)
    - [Enrollment](#enrollment)
    - [Progress](#progress)
    - [Quiz](#quiz)
    - [QuizAttempt](#quizattempt)
    - [CourseInteraction](#courseinteraction)
  - [Authentication and Authorization](#authentication-and-authorization)
    - [Authentication Flow](#authentication-flow)
    - [Security Measures](#security-measures)
    - [Role-Based Authorization](#role-based-authorization)
  - [Application Workflow](#application-workflow)
  - [Course Enrollment Workflow](#course-enrollment-workflow)
  - [Lesson Learning and Progress Tracking](#lesson-learning-and-progress-tracking)
    - [Course Player (`/learn/:courseId`)](#course-player-learncourseid)
    - [Progress Calculation (Backend)](#progress-calculation-backend)
  - [Course Recommendation System](#course-recommendation-system)
    - [Hybrid Formula](#hybrid-formula)
    - [Component Algorithms](#component-algorithms)
    - [Exclusions \& Fallbacks](#exclusions--fallbacks)
    - [Endpoints](#endpoints)
  - [Dashboard and Analytics](#dashboard-and-analytics)
    - [Progress Page (`/progress`)](#progress-page-progress)
  - [API Documentation](#api-documentation)
  - [API Endpoints Reference](#api-endpoints-reference)
    - [Authentication](#authentication)
    - [Users](#users)
    - [Courses](#courses)
    - [Enrollments](#enrollments)
    - [Progress](#progress-1)
    - [Quizzes](#quizzes)
    - [Recommendations](#recommendations)
    - [Dashboard](#dashboard)
  - [Environment Variables Configuration](#environment-variables-configuration)
    - [`server/.env` (create from `server/.env.example`)](#serverenv-create-from-serverenvexample)
    - [`client/.env` (create from `client/.env.example`)](#clientenv-create-from-clientenvexample)
  - [Installation and Setup](#installation-and-setup)
    - [Prerequisites](#prerequisites)
    - [Step 1 — Clone / Navigate to Project Root](#step-1--clone--navigate-to-project-root)
    - [Step 2 — Install Root Dependencies](#step-2--install-root-dependencies)
    - [Step 3 — Install Frontend Dependencies](#step-3--install-frontend-dependencies)
    - [Step 4 — Install Backend Dependencies](#step-4--install-backend-dependencies)
    - [Step 5 — Configure Environment Files](#step-5--configure-environment-files)
  - [Running the Application Locally](#running-the-application-locally)
    - [Option A: Start Both Together (Recommended for Development)](#option-a-start-both-together-recommended-for-development)
    - [Option B: Start Backend Only (Terminal 1)](#option-b-start-backend-only-terminal-1)
    - [Option C: Start Frontend Only (Terminal 2)](#option-c-start-frontend-only-terminal-2)
    - [Expected Output](#expected-output)
  - [Database Setup and Seeding](#database-setup-and-seeding)
    - [Prerequisites](#prerequisites-1)
    - [Run the Seed Script](#run-the-seed-script)
    - [Demo Login Credentials (development only)](#demo-login-credentials-development-only)
  - [Testing Instructions](#testing-instructions)
    - [Backend Tests (Node.js built-in test runner)](#backend-tests-nodejs-built-in-test-runner)
    - [Frontend Tests (Vitest)](#frontend-tests-vitest)
    - [Production Build](#production-build)
    - [Linting](#linting)
  - [Production Build](#production-build-1)
  - [Error Handling and Troubleshooting](#error-handling-and-troubleshooting)
  - [Security Considerations](#security-considerations)
  - [Future Improvements](#future-improvements)
  - [Contribution Guidelines](#contribution-guidelines)
  - [License](#license)
  - [Author / Developer Information](#author--developer-information)

---

## Project Overview

The Online Learning & Course Recommendation Platform is a full-stack EdTech application that enables learners to register, build a learning profile, browse courses, enroll, track progress, attempt quizzes, and receive personalized course recommendations. Instructors can create and manage courses, while administrators have application-level oversight.

The platform demonstrates practical MERN stack development with a functional hybrid recommendation system that does not require external AI APIs or paid services.

---

## Project Objectives

- Enable secure learner registration and login with JWT HTTP-only cookies
- Allow learners to create and update profiles with interests, current skills, and target skills
- Provide course browsing, searching, filtering, sorting, and pagination
- Support course enrollment with duplicate prevention
- Track lesson completion and calculate course progress on the backend
- Implement server-side quiz evaluation with attempt history
- Deliver personalized course recommendations via a hybrid algorithm
- Provide a learner dashboard with database-driven statistics
- Allow instructors to create, edit, publish, and unpublish courses
- Protect all role-specific endpoints with backend authorization middleware

---

## Key Features

| Module | Features |
|--------|----------|
| **Authentication** | Register, login, logout, session restoration, JWT HTTP-only cookies, password hashing with bcryptjs, rate limiting |
| **Authorization** | Role-based access control (learner, instructor, admin) enforced on the backend |
| **User Profiles** | Update name, interests, current skills, target skills, learning level, and learning goal |
| **Courses** | Browse, search, filter (category, level, skill), sort, paginate, view course details with modules and lessons |
| **Enrollment** | Enroll in courses, prevent duplicate enrollment, view enrolled courses |
| **Learning Player** | Video lesson player, module/lesson sidebar, mark lesson complete, course completion percentage, next lesson navigation |
| **Quizzes** | Multiple-choice questions, server-side evaluation, score/percentage/pass-fail, answer explanations, attempt history |
| **Recommendations** | Home recommendations, because-you-watched, skill-gap, similar learners — with explainable reasons |
| **Dashboard** | Welcome message, enrollment stats, progress charts, recommended courses, continue learning |
| **My Learning** | All enrolled courses with in-progress and completed status |
| **Progress** | Total learning hours, completed lessons, course-wise progress, weekly activity chart, quiz performance |
| **Instructor** | Create, edit, publish/unpublish courses, view managed courses |

---

## Technology Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.x | UI library |
| Vite | 8.x | Build tool and dev server |
| React Router DOM | 7.x | Client-side routing |
| Tailwind CSS | 4.x | Styling (via `@tailwindcss/vite`) |
| Axios | 1.7.x | HTTP client with credentials |
| Lucide React | 0.46.x | Icons |
| Recharts | 2.13.x | Data visualization |
| React Context API | Built-in | Authentication state management |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 24 LTS | Runtime |
| Express | 5.x | Web framework |
| Mongoose | 9.x | MongoDB ODM |
| bcryptjs | 3.x | Password hashing |
| jsonwebtoken | 9.x | JWT authentication |
| cookie-parser | 1.4.x | Cookie parsing |
| cors | 2.8.x | Cross-origin resource sharing |
| helmet | 8.x | Security headers |
| express-rate-limit | 8.x | Rate limiting |
| express-validator | 7.x | Input validation |
| dotenv | 18.x | Environment variables |
| nodemon | 3.x | Development auto-restart |

### Database
| Technology | Purpose |
|------------|---------|
| MongoDB Atlas | Cloud database |
| Mongoose | ODM with schemas, indexes, and ObjectId references |

### Testing
| Technology | Purpose |
|------------|---------|
| Node.js built-in test runner | Backend API and logic tests |
| Vitest | Frontend unit tests |

---

## System Architecture

```mermaid
graph TD
    Client[React Frontend<br>http://localhost:5173] -->|HTTPS/API| Server[Express Backend<br>http://localhost:5000]
    Server -->|Mongoose ODM| MongoDB[(MongoDB Atlas)]
    
    subgraph Client_Side [Client Side]
        Client --> Pages[Pages]
        Pages --> Components[Components]
        Components --> Context[AuthContext]
        Context -->|HTTP-only cookie| Server
        Components --> Services[API Services]
        Services --> Axios[Axios with credentials]
    end
    
    subgraph Server_Side [Server Side]
        Server --> Routes[Route Files]
        Routes --> Middleware[Auth / Role Middleware]
        Middleware --> Controllers[Controllers]
        Controllers --> Services[Business Logic Services]
        Services --> Models[Mongoose Models]
        Models --> DB[(MongoDB)]
    end
```

### Data Flow Example (Course Enrollment)

```
User clicks "Enroll" on CourseDetailsPage
    → CoursesPage/CourseDetailsPage (frontend)
    → enrollmentService.enroll(courseId) → POST /api/enrollments
    → Express route: enrollmentRoutes
    → authMiddleware (verifies JWT cookie)
    → enrollmentController.enroll
    → Course model (validate course exists & published)
    → Enrollment model (create record, compound unique index prevents duplicates)
    → Progress model (initialize progress record)
    → CourseInteraction model (log 'enroll' interaction)
    → Course model (increment totalEnrollments)
    → API Response → Frontend redirects to /learn/:courseId
```

---

## Complete Project Folder Structure

```
Online-Learning-Course-Recommendation-Platform/
├── client/                          # React + Vite frontend
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   │   ├── assets/                  # Static assets (hero.png, react.svg, vite.svg)
│   │   ├── components/
│   │   │   ├── common/              # Reusable UI components
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── EmptyState.jsx
│   │   │   │   ├── Loader.jsx
│   │   │   │   ├── ProgressBar.jsx
│   │   │   │   └── ProtectedRoute.jsx
│   │   │   ├── courses/             # Course-specific components
│   │   │   │   ├── CourseCard.jsx
│   │   │   │   ├── CourseFilters.jsx
│   │   │   │   ├── CourseGrid.jsx
│   │   │   │   └── LessonList.jsx
│   │   │   ├── layout/              # Layout components
│   │   │   │   ├── AppLayout.jsx
│   │   │   │   ├── AuthLayout.jsx
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   └── Topbar.jsx
│   │   │   ├── progress/            # Progress visualization
│   │   │   │   └── ProgressChart.jsx
│   │   │   └── recommendations/     # Recommendation display
│   │   │       └── RecommendationSection.jsx
│   │   ├── context/                 # React Context providers
│   │   │   └── AuthContext.jsx
│   │   ├── hooks/                   # Custom React hooks
│   │   │   └── useAuth.js
│   │   ├── pages/                   # Page-level components
│   │   │   ├── auth/
│   │   │   │   ├── LoginPage.jsx
│   │   │   │   └── RegisterPage.jsx
│   │   │   ├── CourseDetailsPage.jsx
│   │   │   ├── CoursePlayerPage.jsx
│   │   │   ├── CoursesPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── InstructorCoursesPage.jsx
│   │   │   ├── LandingPage.jsx
│   │   │   ├── MyLearningPage.jsx
│   │   │   ├── OnboardingPage.jsx
│   │   │   ├── ProgressPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   ├── QuizPage.jsx
│   │   │   └── RecommendationsPage.jsx
│   │   ├── services/                # Axios API service modules
│   │   │   ├── api.js               # Axios instance configuration
│   │   │   ├── authService.js
│   │   │   ├── courseService.js
│   │   │   ├── dashboardService.js
│   │   │   ├── learningService.js
│   │   │   ├── quizService.js
│   │   │   ├── recommendationService.js
│   │   │   └── userService.js
│   │   ├── utils/                   # Utility functions
│   │   │   ├── constants.js         # Constants (interests, skills, categories)
│   │   │   └── formatters.js        # Date, duration, percent formatting
│   │   ├── App.jsx                  # Route configuration
│   │   ├── main.jsx                 # Entry point with BrowserRouter
│   │   └── index.css                # Tailwind CSS + base styles
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                          # Express + Mongoose backend
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── app.js                   # Express app configuration
│       ├── server.js                # Entry point (DB connect + listen)
│       ├── config/
│       │   └── db.js                # MongoDB connection
│       ├── controllers/             # HTTP request handlers
│       │   ├── authController.js
│       │   ├── courseController.js
│       │   ├── dashboardController.js
│       │   ├── enrollmentController.js
│       │   ├── progressController.js
│       │   ├── quizController.js
│       │   ├── recommendationController.js
│       │   └── userController.js
│       ├── middleware/              # Express middleware
│       │   ├── authMiddleware.js
│       │   ├── errorMiddleware.js
│       │   ├── notFoundMiddleware.js
│       │   └── roleMiddleware.js
│       ├── models/                  # Mongoose schemas
│       │   ├── Course.js
│       │   ├── CourseInteraction.js
│       │   ├── Enrollment.js
│       │   ├── Progress.js
│       │   ├── Quiz.js
│       │   ├── QuizAttempt.js
│       │   └── User.js
│       ├── routes/                  # API route definitions
│       │   ├── authRoutes.js
│       │   ├── courseRoutes.js
│       │   ├── dashboardRoutes.js
│       │   ├── enrollmentRoutes.js
│       │   ├── progressRoutes.js
│       │   ├── quizRoutes.js
│       │   ├── recommendationRoutes.js
│       │   └── userRoutes.js
│       ├── seed/                    # Database seed script and data
│       │   ├── seed.js
│       │   └── seedData.js
│       ├── services/                # Business logic
│       │   ├── progressService.js
│       │   └── recommendationService.js
│       ├── tests/                   # Backend tests (Node test runner)
│       │   ├── progress.test.js
│       │   └── recommendation.test.js
│       └── utils/                   # Utilities
│           ├── AppError.js
│           └── asyncHandler.js
│
├── docs/
│   ├── architecture.md
│   ├── api-documentation.md
│   ├── database-schema.md
│   ├── setup-guide.md
│   └── screenshots/
│       ├── README.md
│       └── (screenshot directories)
│
├── .gitignore
├── package.json                     # Root scripts (concurrently)
└── README.md
```

---

## Frontend Architecture

### Entry Point
`client/src/main.jsx` — Renders the app inside `BrowserRouter` with `StrictMode`.

### Routing
`client/src/App.jsx` — Defines all routes using `react-router-dom`:

- **Public routes** (inside `AuthLayout`): `/login`, `/register`
- **Protected routes** (inside `AppLayout`, wrapped in `ProtectedRoute`): `/dashboard`, `/courses`, `/courses/:courseId`, `/learn/:courseId`, `/quiz/:quizId`, `/recommendations`, `/my-learning`, `/progress`, `/profile`, `/onboarding`
- **Role-restricted**: `/instructor/courses` (instructor or admin only)
- **Fallback**: `*` redirects to `/`

### State Management
`client/src/context/AuthContext.jsx` — Provides authentication state (`user`, `loading`, `isAuthenticated`, `login`, `register`, `logout`, `restoreSession`, `updateUser`). Session is restored on mount by calling `GET /api/auth/me`. A custom `auth-expired` window event clears the user on 401 responses.

### API Communication
`client/src/services/api.js` — Creates an Axios instance with:
- `baseURL` from `VITE_API_URL`
- `withCredentials: true` (sends HTTP-only cookies)
- Response interceptor that dispatches `auth-expired` on 401

Each domain has its own service file (`authService.js`, `courseService.js`, `userService.js`, `learningService.js`, `quizService.js`, `recommendationService.js`, `dashboardService.js`).

### Styling
Tailwind CSS 4 via `@tailwindcss/vite`. Custom component classes (`btn`, `card`, `input`, `label`) are defined in `client/src/index.css` using `@layer components`.

---

## Backend Architecture

### Entry Point
`server/src/server.js` — Connects to MongoDB via `connectDB()`, then starts the Express server on `PORT`.

### App Configuration
`server/src/app.js` — Configures Express with:
- Helmet (security headers, CSP disabled)
- CORS with `CLIENT_URL` origin and `credentials: true`
- cookie-parser, express.json, express.urlencoded
- `express-rate-limit` on `/api/auth` (50 requests per 15 minutes)
- All API route mounts
- `notFoundMiddleware` and centralized `errorMiddleware`

### Middleware
| File | Responsibility |
|------|---------------|
| `authMiddleware.js` | Verifies JWT HTTP-only cookie, attaches `req.user` |
| `roleMiddleware.js` | Restricts access to specified roles |
| `errorMiddleware.js` | Centralized error handling (CastError, validation, duplicate key) |
| `notFoundMiddleware.js` | Handles undefined routes |

### Controllers
Each controller handles HTTP request/response for a domain and delegates business logic to services or models.

### Services
| File | Responsibility |
|------|---------------|
| `recommendationService.js` | Hybrid recommendation algorithm (content-based, collaborative, skill-gap) |
| `progressService.js` | Progress percentage calculation and overview aggregation |

### Models
Mongoose schemas with validation, indexes, and relationships. See [Database Design and Models](#database-design-and-models).

---

## Database Design and Models

Database: `online_learning_platform` on MongoDB Atlas.

### User
| Field | Type | Notes |
|-------|------|-------|
| `name` | String | Required, max 100 chars |
| `email` | String | Required, unique, lowercase, indexed |
| `passwordHash` | String | Required, min 8 chars, `select: false` (never returned) |
| `role` | String | `learner` \| `instructor` \| `admin`, default `learner` |
| `interests` | [String] | Array of interest categories |
| `currentSkills` | [String] | Array of skills the user already knows |
| `targetSkills` | [String] | Array of skills the user wants to learn |
| `learningLevel` | String | `beginner` \| `intermediate` \| `advanced` |
| `learningGoal` | String | User's learning objective |
| `profileCompleted` | Boolean | Default `false` |
| `createdAt`, `updatedAt` | Date | Timestamps |

Index: `email` (unique)

### Course
| Field | Type | Notes |
|-------|------|-------|
| `title` | String | Required, max 200 chars |
| `slug` | String | Unique, lowercase, indexed |
| `shortDescription` | String | |
| `description` | String | Required |
| `category` | String | Required, indexed |
| `tags` | [String] | |
| `skillsTaught` | [String] | |
| `prerequisites` | String | |
| `level` | String | `beginner` \| `intermediate` \| `advanced` |
| `duration` | Number | Hours |
| `thumbnailUrl` | String | |
| `instructorId` | ObjectId | Ref `User`, indexed |
| `modules` | [subdoc] | Array of module subdocuments |
| `status` | String | `draft` \| `published`, default `draft` |
| `rating` | Number | 0–5, default 0 |
| `totalEnrollments` | Number | Default 0 |
| `createdAt`, `updatedAt` | Date | Timestamps |

**Module subdocument:** `title`, `description`, `order`, `lessons[]`

**Lesson subdocument:** `title`, `description`, `videoUrl`, `duration`, `resources[]`, `order`, `_id`

Indexes: `title`+`description` (text), `category`, `level`, `status`, `instructorId`

### Enrollment
| Field | Type | Notes |
|-------|------|-------|
| `userId` | ObjectId | Ref `User`, indexed |
| `courseId` | ObjectId | Ref `Course`, indexed |
| `status` | String | `enrolled` \| `completed`, default `enrolled` |
| `enrolledAt` | Date | Default now |
| `completedAt` | Date | Set when course is 100% complete |

Index: `{userId, courseId}` (unique compound), `userId`, `courseId`

### Progress
| Field | Type | Notes |
|-------|------|-------|
| `userId` | ObjectId | Ref `User`, indexed |
| `courseId` | ObjectId | Ref `Course`, indexed |
| `completedLessonIds` | [ObjectId] | IDs of completed lessons |
| `lastAccessedLessonId` | ObjectId | |
| `totalWatchedSeconds` | Number | Default 0 |
| `progressPercentage` | Number | 0–100, backend-calculated |
| `updatedAt` | Date | Timestamps |

Index: `{userId, courseId}` (unique compound), `userId`

Progress is calculated server-side from actual published lesson count; manually submitted percentages are ignored.

### Quiz
| Field | Type | Notes |
|-------|------|-------|
| `courseId` | ObjectId | Ref `Course` |
| `lessonId` | ObjectId | Ref `Course.modules.lessons` |
| `title` | String | Required |
| `description` | String | |
| `questions` | [subdoc] | Array of question subdocuments |
| `marks` | Number | Default 0 |
| `passingPercentage` | Number | 0–100, default 60 |
| `createdAt`, `updatedAt` | Date | Timestamps |

**Question subdocument:** `question`, `options[]`, `correctAnswerIndex`, `explanation`, `_id`

Indexes: `courseId`, `lessonId`

Learner-facing responses exclude `correctAnswerIndex`.

### QuizAttempt
| Field | Type | Notes |
|-------|------|-------|
| `userId` | ObjectId | Ref `User` |
| `quizId` | ObjectId | Ref `Quiz` |
| `courseId` | ObjectId | Ref `Course` |
| `answers` | [subdoc] | `questionId`, `selectedOptionIndex` |
| `score` | Number | |
| `percentage` | Number | 0–100 |
| `passed` | Boolean | |
| `submittedAt` | Date | Default now |

Indexes: `{userId, quizId}`, `userId`, `courseId`

### CourseInteraction
| Field | Type | Notes |
|-------|------|-------|
| `userId` | ObjectId | Ref `User` |
| `courseId` | ObjectId | Ref `Course` |
| `interactionType` | String | `view` \| `watch` \| `enroll` \| `complete` \| `quiz` \| `rate` |
| `interactionWeight` | Number | Default 1 |
| `createdAt` | Date | Default now |

Indexes: `{userId, courseId}`, `userId`, `interactionType`

Used as input to the collaborative filtering recommendation engine.

---

## Authentication and Authorization

### Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend (React)
    participant A as API (Express)
    participant D as (MongoDB)
    
    U->>F: Submit login credentials
    F->>A: POST /api/auth/login {email, password}
    A->>D: Find user by email
    D-->>A: User document
    A->>A: bcrypt.compare(password, passwordHash)
    A->>A: Sign JWT (id + role, 7d expiry)
    A->>F: Set-Cookie: olcp_token=<jwt> (HttpOnly, SameSite=Lax)
    F->>F: Store user in AuthContext (no localStorage)
    
    Note over F,A: On page refresh:
    F->>A: GET /api/auth/me (cookie sent automatically)
    A->>A: Verify JWT
    A->>F: Return user object
    
    U->>F: Click Logout
    F->>A: POST /api/auth/logout
    A->>F: Clear olcp_token cookie
```

### Security Measures
- **JWT stored in HTTP-only cookies** — never in localStorage or sessionStorage
- **bcryptjs** with 12 salt rounds for password hashing
- **`passwordHash` excluded** from all API responses via `toJSON`
- **CORS** restricted to `CLIENT_URL` with `credentials: true`
- **Helmet** for security headers
- **Rate limiting** on `/api/auth` (50 requests / 15 min)
- **Input validation** via express-validator
- **Centralized error handling** — no stack traces leaked in production

### Role-Based Authorization

| Route Pattern | Allowed Roles | Middleware |
|---------------|---------------|------------|
| `POST /api/courses` | instructor, admin | `authMiddleware` + `roleMiddleware` |
| `PATCH /api/courses/:id` | instructor, admin | `authMiddleware` + `roleMiddleware` |
| `DELETE /api/courses/:id` | instructor, admin | `authMiddleware` + `roleMiddleware` |
| `PATCH /api/courses/:id/publish` | instructor, admin | `authMiddleware` + `roleMiddleware` |
| `GET /api/courses/instructor/my` | instructor, admin | `authMiddleware` + `roleMiddleware` |

Course ownership is additionally verified in controllers (`course.instructorId === req.user.id`).

---

## Application Workflow

```mermaid
flowchart TD
    Start([User visits site]) --> Landing[Landing Page /]
    Landing -->|Register| Register[Register Page /register]
    Landing -->|Login| Login[Login Page /login]
    Register -->|Success| Onboarding[Onboarding /onboarding]
    Login -->|Success| Dashboard[Dashboard /dashboard]
    Onboarding -->|Save profile| Dashboard
    Dashboard -->|Browse| Courses[Courses /courses]
    Courses -->|Search/Filter| Courses
    Courses -->|View details| CourseDetails[Course Details /courses/:id]
    CourseDetails -->|Enroll| Enroll[Enroll → /learn/:id]
    CourseDetails -->|Already enrolled| Player[Course Player /learn/:id]
    Player -->|Complete lesson| Progress[Update progress]
    Player -->|Quiz| Quiz[Quiz /quiz/:id]
    Quiz -->|Submit| QuizResults[View results]
    Dashboard -->|Recommendations| Recs[Recommendations /recommendations]
    Dashboard -->|My Learning| MyLearning[My Learning /my-learning]
    Dashboard -->|Analytics| ProgressPage[Progress /progress]
    User -->|Update profile| Profile[Profile /profile]
    Instructor -->|Manage courses| InstructorPage[Instructor Courses /instructor/courses]
```

---

## Course Enrollment Workflow

1. User browses courses at `/courses` (search, filter by category/level/skill, sort, paginate)
2. User clicks a course to view details at `/courses/:courseId`
3. User clicks "Enroll now"
4. Frontend calls `POST /api/enrollments` with `{ courseId }`
5. Backend verifies:
   - User is authenticated (JWT cookie)
   - Course exists and is `published`
   - No existing enrollment (compound unique index on `userId` + `courseId`)
6. Backend creates:
   - `Enrollment` record (status: `enrolled`)
   - `Progress` record (initialized with empty completed lessons)
   - `CourseInteraction` (type: `enroll`, weight: 5)
   - Increments `course.totalEnrollments`
7. Frontend redirects to `/learn/:courseId`

Duplicate enrollment attempts return a 400 error.

---

## Lesson Learning and Progress Tracking

### Course Player (`/learn/:courseId`)
- Video player with sample video URLs (configurable per lesson)
- Module/lesson sidebar with completion indicators
- Current lesson title, description, duration, and resources
- "Mark Complete" button
- Course completion percentage
- Previous/Next lesson navigation

### Progress Calculation (Backend)
1. `GET /api/progress/:courseId` returns:
   - `totalLessons` (count of all lessons across all modules)
   - `completedLessons` (count of completed lesson IDs)
   - `progressPercentage` = `Math.round((completed / total) * 100)`
   - `totalWatchedSeconds`
   - `lastAccessedLessonId`
2. `PATCH /api/progress/:courseId/lessons/:lessonId` marks a lesson complete:
   - Prevents duplicate completion (400 if already completed)
   - Validates lesson reference exists in the course
   - Updates `completedLessonIds`, `lastAccessedLessonId`
   - Recalculates `progressPercentage`
   - If 100%: marks `Enrollment` as `completed`, logs `complete` interaction
   - Otherwise: logs `watch` interaction
3. `PATCH /api/progress/:courseId/watched` accumulates watched seconds

---

## Course Recommendation System

The recommendation engine implements a **hybrid algorithm** with no external AI dependencies.

### Hybrid Formula

```
R = 0.55·C + 0.30·CF + 0.15·S
```

Where:
- **C** = Content-based similarity (0–100)
- **CF** = Collaborative filtering similarity (0–100)
- **S** = Skill-gap relevance (0–100)

### Component Algorithms

**1. Content-Based Filtering (C)**
- Compares user interests, current skills, and target skills against course category, tags, and skills taught
- Uses TF-IDF weighting on course tokens
- Normalized to 0–100 using min-max normalization

**2. Collaborative Filtering (CF)**
- Builds a user-course interaction matrix from `CourseInteraction` records
- Computes cosine similarity between the target user and all other users
- Recommends courses positively interacted with by similar users
- When collaborative data is unavailable (single user or no interactions), CF weight is redistributed to content (0.70) and skill-gap (0.30)

**3. Skill-Gap Recommendations (S)**
- Computes missing skills = `targetSkills` − `currentSkills`
- Recommends courses that teach those missing skills
- Relevance = fraction of missing skills taught by the course
- If no missing skills, returns an informative message

### Exclusions & Fallbacks
- Excludes already enrolled courses
- Excludes completed courses
- Excludes draft/unpublished courses
- Removes duplicates
- Returns meaningful fallback results when data is sparse

### Endpoints
| Endpoint | Description |
|----------|-------------|
| `GET /api/recommendations/home` | Hybrid recommendations across 4 sections |
| `GET /api/recommendations/because-you-watched/:courseId` | Content-similar courses to a viewed course |
| `GET /api/recommendations/skill-gap` | Courses teaching missing target skills |

Every recommendation includes explainable reasons (e.g., "Matches your Web Development interest", "Covers your target skill: React.js").

---

## Dashboard and Analytics

The learner dashboard (`/dashboard`) displays database-driven statistics:

- Personalized welcome message
- Total enrolled, completed, and in-progress courses
- Overall learning progress percentage
- Weekly activity bar chart (Recharts)
- "Recommended For You" section
- "Because You Watched" section
- "Improve Your Skills" section
- "Popular Among Similar Learners" section

### Progress Page (`/progress`)
- Total learning hours
- Completed lessons count
- Overall progress
- Course-wise progress bars
- Weekly activity chart
- Completed course list

---

## API Documentation

Base URL: `http://localhost:5000/api`

All responses follow the format:
```json
{
  "success": true|false,
  "status": "success|fail|error",
  "data": { ... },
  "message": "..."
}
```

Errors return:
```json
{
  "success": false,
  "status": "fail|error",
  "message": "Human-readable error message"
}
```

---

## API Endpoints Reference

### Authentication

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register a new user (hashes password, sets cookie) |
| POST | `/api/auth/login` | No | Authenticate user (sets HTTP-only JWT cookie) |
| POST | `/api/auth/logout` | No | Clear authentication cookie |
| GET | `/api/auth/me` | Yes (cookie) | Get current authenticated user |

### Users

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/users/me` | Yes | Get user profile (excludes passwordHash) |
| PUT | `/api/users/me/profile` | Yes | Update name, learning level, learning goal |
| PUT | `/api/users/me/interests` | Yes | Update interests array |
| PUT | `/api/users/me/skills` | Yes | Update currentSkills and targetSkills arrays |

### Courses

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/courses` | No | List published courses (search, filter, sort, paginate) |
| GET | `/api/courses/:courseId` | Yes* | Get course details with modules & lessons (logs view interaction if authenticated) |
| POST | `/api/courses` | Yes (instructor/admin) | Create a new course |
| PATCH | `/api/courses/:courseId` | Yes (instructor/admin) | Update own course |
| DELETE | `/api/courses/:courseId` | Yes (instructor/admin) | Delete own course |
| PATCH | `/api/courses/:courseId/publish` | Yes (instructor/admin) | Publish or unpublish a course |
| GET | `/api/courses/instructor/my` | Yes (instructor/admin) | List courses owned by the instructor |

\* `getCourse` is publicly readable; interaction logging requires authentication.

### Enrollments

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/enrollments` | Yes | Enroll in a course (prevents duplicates) |
| GET | `/api/enrollments/my` | Yes | Get user's enrollments with populated course data |
| GET | `/api/enrollments/:courseId` | Yes | Get enrollment status for a specific course |

### Progress

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/progress/:courseId` | Yes | Get course progress (lessons completed, percentage) |
| PATCH | `/api/progress/:courseId/lessons/:lessonId` | Yes | Mark a lesson as complete |
| PATCH | `/api/progress/:courseId/watched` | Yes | Update watched seconds |
| GET | `/api/progress/overview` | Yes | Get overall learner progress summary |

### Quizzes

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/quizzes/:quizId` | Yes | Get quiz (correctAnswerIndex excluded from questions) |
| POST | `/api/quizzes/:quizId/attempts` | Yes | Submit answers, get server-evaluated score |
| GET | `/api/quizzes/:quizId/attempts/my` | Yes | Get user's attempt history for a quiz |

### Recommendations

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/recommendations/home` | Yes | Hybrid recommendations (4 sections) |
| GET | `/api/recommendations/because-you-watched/:courseId` | Yes | Courses related to a viewed course |
| GET | `/api/recommendations/skill-gap` | Yes | Courses teaching missing target skills |

### Dashboard

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/dashboard/stats` | Yes | Dashboard statistics (enrolled, completed, in-progress, hours) |
| GET | `/api/dashboard/activity` | Yes | Weekly activity and totals |
| GET | `/api/dashboard/health` | No | Health check endpoint |

---

## Environment Variables Configuration

### `server/.env` (create from `server/.env.example`)

| Line | Variable | Required | Example Value | Description |
|------|----------|----------|---------------|-------------|
| 1 | `PORT` | No | `5000` | Server port |
| 2 | `NODE_ENV` | No | `development` | Environment mode |
| 3 | `CLIENT_URL` | Yes | `http://localhost:5173` | Frontend URL for CORS |
| 4 | `MONGODB_URI` | Yes | `mongodb+srv://...` | MongoDB Atlas connection string |
| 5 | `JWT_SECRET` | Yes | `YOUR_SECURE_RANDOM_SECRET` | Secret for JWT signing |
| 6 | `JWT_EXPIRES_IN` | No | `7d` | Token expiration |
| 7 | `COOKIE_NAME` | No | `olcp_token` | Cookie name |

**Manual configuration required:**
- Line 4: Enter your personal MongoDB Atlas connection string
- Line 5: Generate a secure random JWT secret

### `client/.env` (create from `client/.env.example`)

| Line | Variable | Required | Example Value | Description |
|------|----------|----------|---------------|-------------|
| 1 | `VITE_API_URL` | Yes | `http://localhost:5000/api` | Backend API base URL |

**Manual configuration required:**
- Line 1: Backend API base URL

> **Important:** Never commit `.env` files. They are gitignored. Create them manually from the `.env.example` templates. Do not place secrets in React source files.

---

## Installation and Setup

### Prerequisites
- Node.js 24 LTS (or >=20)
- npm (comes with Node.js)
- MongoDB Atlas cluster (free tier is sufficient)
- Git

### Step 1 — Clone / Navigate to Project Root

```powershell
cd 'C:\Users\kumar\OneDrive\Desktop\Ayush_Kumar_Dubey\Full stack project\2 Online Learning & Course Recommendation Platform\Online-Learning-Course-Recommendation-Platform'
```

### Step 2 — Install Root Dependencies

```powershell
npm install
```

### Step 3 — Install Frontend Dependencies

```powershell
cd client
npm install
cd ..
```

### Step 4 — Install Backend Dependencies

```powershell
cd server
npm install
cd ..
```

### Step 5 — Configure Environment Files

From the project root:

```powershell
copy server\.env.example server\.env
copy client\.env.example client\.env
```

Then edit the files:

**`server/.env`** — Replace line 4 with your MongoDB Atlas URI and line 5 with a secure JWT secret:
```
MONGODB_URI=mongodb+srv://<USER>:<PASSWORD>@<CLUSTER>/online_learning_platform?retryWrites=true&w=majority
JWT_SECRET=<generate-a-secure-random-string>
```

**`client/.env`** — Verify line 1:
```
VITE_API_URL=http://localhost:5000/api
```

---

## Running the Application Locally

### Option A: Start Both Together (Recommended for Development)

From the project root:

```powershell
npm run dev
```

This starts:
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:5173`

### Option B: Start Backend Only (Terminal 1)

From the project root:

```powershell
npm run dev:server
```

### Option C: Start Frontend Only (Terminal 2)

From the project root:

```powershell
npm run dev:client
```

### Expected Output
- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- Health API: http://localhost:5000/api/dashboard/health

---

## Database Setup and Seeding

### Prerequisites
1. Create a MongoDB Atlas cluster at https://cloud.mongodb.com
2. Create a database user and note the credentials
3. Add your IP address to the Atlas Network Access list
4. Configure `server/.env` with your `MONGODB_URI`

### Run the Seed Script

From the project root:

```powershell
npm run seed
```

The seed script:
- Is **idempotent** (uses upserts, never drops the database)
- Creates 16 demo courses across Web Development, Data Science, AI, Cybersecurity, Cloud Computing, Programming, and UI/UX Design
- Creates demo learner and instructor accounts
- Creates synthetic learners for collaborative filtering
- Seeds course interactions for recommendation demonstrations
- Sets up one ongoing enrollment and one completed course for the demo learner

### Demo Login Credentials (development only)

| Role | Email | Password |
|------|-------|----------|
| Learner | `learner@demo.com` | `Learn123!` |
| Instructor | `instructor@demo.com` | `Teach123!` |

> **Warning:** These credentials are development-only. Change them before any production deployment.

---

## Testing Instructions

### Backend Tests (Node.js built-in test runner)

From the project root:

```powershell
npm run test
```

This runs tests in `server/src/tests/`:
- `progress.test.js` — Tests progress percentage calculation
- `recommendation.test.js` — Tests Jaccard similarity and normalization functions

### Frontend Tests (Vitest)

From the `client` directory:

```powershell
cd client
npm run test
cd ..
```

### Production Build

From the project root:

```powershell
npm run build
```

Output: `client/dist/`

### Linting

From the project root:

```powershell
npm run lint
```

---

## Production Build

```powershell
npm run build
```

This builds the Vite frontend into `client/dist/`. The backend is not bundled; it runs via `node src/server.js` with `NODE_ENV=production`.

For production deployment:
1. Set `NODE_ENV=production` in `server/.env`
2. Ensure `CLIENT_URL` points to your production frontend URL
3. Set `COOKIE_NAME` and `JWT_SECRET` to secure values
4. Serve `client/dist/` via a static file server or reverse proxy
5. Configure secure cookie settings (`secure: true` is automatic when `NODE_ENV=production`)

---

## Error Handling and Troubleshooting

| Error | Likely Cause | Solution |
|-------|-------------|----------|
| `MONGODB_URI is missing` | `server/.env` not configured | Add `MONGODB_URI` to `server/.env` |
| `JWT_SECRET is missing` | `server/.env` not configured | Add `JWT_SECRET` to `server/.env` |
| `Invalid scheme, expected connection string` | Malformed MongoDB URI | Verify URI starts with `mongodb+srv://` |
| `Invalid email or password` (401) | Wrong credentials | Check email/password; use demo credentials |
| `Email already registered` (400) | Duplicate email | Use a different email or login instead |
| `Password must be at least 8 characters` (400) | Weak password | Use a password with 8+ characters |
| `Course not found` (404) | Invalid course ID | Verify the course ID exists |
| `Course is not published` (403) | Draft course | Only published courses are viewable |
| `Already enrolled` (400) | Duplicate enrollment | You are already enrolled in this course |
| `Lesson already completed` (400) | Duplicate lesson completion | Lesson is already marked complete |
| `Not authorized` (403) | Insufficient role | Requires instructor or admin role |
| `Cannot find module concurrently` | Root deps not installed | Run `npm install` at project root |

All errors return user-friendly messages without exposing stack traces in production.

---

## Security Considerations

1. **No secrets in frontend** — JWT secrets, database credentials, and quiz correct answers are never exposed to the browser
2. **HTTP-only cookies** — Authentication tokens are inaccessible to JavaScript, preventing XSS token theft
3. **Password hashing** — bcryptjs with 12 salt rounds
4. **Role-based middleware** — Backend enforces authorization; frontend UI hiding is supplementary only
5. **Rate limiting** — Authentication endpoints limited to prevent brute-force attacks
6. **Input validation** — express-validator on all mutable endpoints
7. **CORS with credentials** — Restricted to the configured frontend origin
8. **No quiz answers leaked** — `correctAnswerIndex` is excluded from learner-facing quiz responses

---

## Future Improvements

- Video resume/remember position
- Certificates upon course completion
- Instructor analytics and earnings dashboard
- Payment integration for paid courses
- Real video hosting (replace sample URLs)
- Course ratings and reviews
- Additional recommendation signals (ratings, reviews, completion rate)
- Email notifications and password reset
- Dark mode theme toggle

---

## Contribution Guidelines

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Make your changes
4. Run tests (`npm run test`)
5. Run the production build (`npm run build`)
6. Commit your changes (`git commit -m "feat: describe your change"`)
7. Push to your branch (`git push origin feature/your-feature`)
8. Open a Pull Request

Please follow the existing code style and ensure all changes are tested before submitting.

---

## License

This project is licensed under the MIT License.

---

## Author / Developer Information

**Project:** Online Learning & Course Recommendation Platform  
**Stack:** MERN (MongoDB, Express, React, Node.js)  
**Repository:** https://github.com/ayushkrdubey-23/Online-Learning-Course-Recommendation-Platform

Built as a demonstration of full-stack MERN development with a hybrid recommendation engine, secure authentication, role-based access control, and database-driven progress tracking.