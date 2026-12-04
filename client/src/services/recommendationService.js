import api from './api.js'

export const quizService = {
  get: (quizId) => api.get(`/quizzes/${quizId}`),
  submit: (quizId, answers) => api.post(`/quizzes/${quizId}/attempts`, { answers }),
  myAttempts: (quizId) => api.get(`/quizzes/${quizId}/attempts/my`),
}

export const recommendationService = {
  home: () => api.get('/recommendations/home'),
  becauseYouWatched: (courseId) => api.get(`/recommendations/because-you-watched/${courseId}`),
  skillGap: () => api.get('/recommendations/skill-gap'),
}

export const dashboardService = {
  stats: () => api.get('/dashboard/stats'),
  activity: () => api.get('/dashboard/activity'),
  health: () => api.get('/dashboard/health'),
}
