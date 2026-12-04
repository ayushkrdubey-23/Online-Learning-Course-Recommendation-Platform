# Architecture

## Overview

The Online Learning & Course Recommendation Platform is a decoupled full-stack application:

- **Client**: React.js SPA bundled with Vite, served on http://localhost:5173
- **Server**: Express.js REST API, served on http://localhost:5000
- **Database**: MongoDB Atlas accessed via Mongoose ODM

## Data Flow

1. Client requests authenticate via Axios with `withCredentials: true`.
2. Server sets an HTTP-only JWT cookie (`olcp_token`).
3. Subsequent requests send the cookie automatically; `authMiddleware` verifies it.
4. Role-based middleware (`roleMiddleware`) guards instructor/admin endpoints.
5. Controllers delegate business logic to services (recommendation, progress).
6. Models define Mongoose schemas with indexes and validation.

## Authentication Flow

```
Client login POST /api/auth/login
  -> bcryptjs compare passwordHash
  -> JWT signed (id + role), expires 7d
  -> Set-Cookie: olcp_token=<jwt>; HttpOnly; SameSite=Lax; Secure(production)
Client stores nothing (no localStorage).
On refresh: GET /api/auth/me verifies cookie and restores session.
Logout: POST /api/auth/logout clears cookie.
```

## Recommendation Service Architecture

Dedicated service (`server/src/services/recommendationService.js`) with three algorithms:

1. **Content-based (C)**: TF-IDF weighted overlap of user interests/skills vs course category/tags/skillsTaught
2. **Collaborative (CF)**: Cosine similarity on weighted interaction vectors from `CourseInteraction`
3. **Skill-gap (S)**: Fraction of missing target skills taught by course

Hybrid: `R = 0.55C + 0.30CF + 0.15S`, weights redistribute when CF data unavailable.

## Security Layers

- Helmet (CSP disabled for flexibility)
- CORS with specific `CLIENT_URL` and `credentials: true`
- `express-rate-limit` on `/api/auth`
- `express-validator` for input validation
- Centralized `errorMiddleware` (no stack traces in production)
- HTTP-only, SameSite=Lax cookies
- JWT secret never exposed to frontend

## File Responsibilities

- `models/`: Mongoose schemas, indexes, validation
- `controllers/`: HTTP request/response handling
- `routes/`: API path definitions + middleware wiring
- `middleware/`: auth, role, error, notFound
- `services/`: recommendation algorithms, progress calculations
- `config/`: MongoDB connection
- `seed/`: idempotent seed script + data
- `tests/`: recommendation + progress logic tests

## Technology Versions

- Node.js 24 LTS
- Express 5
- Mongoose 9
- React 19
- Vite 8
- Tailwind CSS 4
