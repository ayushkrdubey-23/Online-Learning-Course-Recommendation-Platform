import api from './api.js'

export const learningService = {
  getProgress: (courseId) => api.get(`/progress/${courseId}`),
  markLessonComplete: (courseId, lessonId) =>
    api.patch(`/progress/${courseId}/lessons/${lessonId}`),
  updateWatchedSeconds: (courseId, { seconds, lessonId }) =>
    api.patch(`/progress/${courseId}/watched`, { seconds, lessonId }),
  overview: () => api.get('/progress/overview'),
}
