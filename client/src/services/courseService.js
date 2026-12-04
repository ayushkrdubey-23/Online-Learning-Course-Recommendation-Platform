import api from './api.js'

export const courseService = {
  list: (params) => api.get('/courses', { params }),
  get: (courseId) => api.get(`/courses/${courseId}`),
  create: (data) => api.post('/courses', data),
  update: (courseId, data) => api.patch(`/courses/${courseId}`, data),
  remove: (courseId) => api.delete(`/courses/${courseId}`),
  publish: (courseId, status) => api.patch(`/courses/${courseId}/publish`, { status }),
  instructor: () => api.get('/courses/instructor/my'),
}

export const enrollmentService = {
  enroll: (courseId) => api.post('/enrollments', { courseId }),
  my: () => api.get('/enrollments/my'),
  get: (courseId) => api.get(`/enrollments/${courseId}`),
}

export const learningService = {
  getProgress: (courseId) => api.get(`/progress/${courseId}`),
  markLessonComplete: (courseId, lessonId) =>
    api.patch(`/progress/${courseId}/lessons/${lessonId}`),
  updateWatchedSeconds: (courseId, { seconds, lessonId }) =>
    api.patch(`/progress/${courseId}/watched`, { seconds, lessonId }),
  overview: () => api.get('/progress/overview'),
}
