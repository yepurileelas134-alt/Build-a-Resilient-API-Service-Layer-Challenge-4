import api from './api';

export const cartService = {
  getUserCart: async (userId = 1) => {
    const { data } = await api.get(`/carts/user/${userId}`);
    return data;
  },

  addToCart: async (productId, userId = 1) => {
    const { data } = await api.post('/carts', {
      userId,
      date: new Date().toISOString(),
      products: [{ productId, quantity: 1 }],
    });
    return data;
  },
};
