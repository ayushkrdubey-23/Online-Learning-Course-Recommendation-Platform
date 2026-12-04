export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  ONBOARDING: '/onboarding',
  DASHBOARD: '/dashboard',
  COURSES: '/courses',
  COURSE_DETAILS: (id) => `/courses/${id}`,
  COURSE_PLAYER: (id) => `/learn/${id}`,
  QUIZ: (id) => `/quiz/${id}`,
  RECOMMENDATIONS: '/recommendations',
  MY_LEARNING: '/my-learning',
  PROGRESS: '/progress',
  PROFILE: '/profile',
  INSTRUCTOR_COURSES: '/instructor/courses',
}

export const INTERESTS = [
  'Web Development',
  'Artificial Intelligence',
  'Data Science',
  'Cybersecurity',
  'Cloud Computing',
  'Programming',
  'UI/UX Design',
]

export const CURRENT_SKILLS = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Python',
  'SQL',
  'Java',
  'Node.js',
  'MongoDB',
  'Machine Learning',
]

export const TARGET_SKILLS = [
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Python',
  'Machine Learning',
  'Data Analytics',
  'Cybersecurity',
]

export const LEARNING_LEVELS = ['beginner', 'intermediate', 'advanced']

export const CATEGORIES = [
  'Web Development',
  'Data Science',
  'Artificial Intelligence',
  'Cybersecurity',
  'Cloud Computing',
  'Programming',
  'UI/UX Design',
]

export const LEVELS = ['beginner', 'intermediate', 'advanced']

export const ROLE_LABELS = {
  learner: 'Learner',
  instructor: 'Instructor',
  admin: 'Admin',
}
