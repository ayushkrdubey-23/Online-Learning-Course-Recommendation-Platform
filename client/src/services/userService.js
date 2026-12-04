import api from './api.js'

export const userService = {
  getProfile: () => api.get('/users/me'),
  updateProfile: (data) => api.put('/users/me/profile', data),
  updateInterests: (interests) => api.put('/users/me/interests', { interests }),
  updateSkills: (currentSkills, targetSkills) =>
    api.put('/users/me/skills', { currentSkills, targetSkills }),
}
