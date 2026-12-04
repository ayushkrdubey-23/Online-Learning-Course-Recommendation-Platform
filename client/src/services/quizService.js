import api from './api.js'

export const quizService = {
  get: (quizId) => api.get(`/quizzes/${quizId}`),
  submit: (quizId, answers) => api.post(`/quizzes/${quizId}/attempts`, { answers }),
  myAttempts: (quizId) => api.get(`/quizzes/${quizId}/attempts/my`),
}
