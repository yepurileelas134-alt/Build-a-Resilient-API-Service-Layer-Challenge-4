import api from './api';

export const userService = {
  getUserProfile: async (id = 1) => {
    const { data } = await api.get(`/users/${id}`);
    return data;
  },

  updateUserProfile: async (id, formData) => {
    const { data } = await api.put(`/users/${id}`, formData);
    return data;
  },
};
