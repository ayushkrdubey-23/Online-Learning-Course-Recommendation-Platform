import api from './api.js'

export const dashboardService = {
  stats: () => api.get('/dashboard/stats'),
  activity: () => api.get('/dashboard/activity'),
  health: () => api.get('/dashboard/health'),
}
