import api from './api.js'

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
}

export const userService = {
  getProfile: () => api.get('/users/me'),
  updateProfile: (data) => api.put('/users/me/profile', data),
  updateInterests: (interests) => api.put('/users/me/interests', { interests }),
  updateSkills: (currentSkills, targetSkills) =>
    api.put('/users/me/skills', { currentSkills, targetSkills }),
}
