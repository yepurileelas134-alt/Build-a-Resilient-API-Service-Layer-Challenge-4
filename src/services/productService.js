import api from './api';

const enrich = (p) => ({
  ...p,
  type: ['API', 'Template', 'CLI Tool', 'SDK', 'Plugin'][p.id % 5],
  pricing: p.id % 3 === 0 ? 'free' : 'paid',
  stars: (3.5 + (p.id % 15) / 10).toFixed(1),
  downloads: Math.floor(p.id * 847 + 1200),
});

export const productService = {
  getAllProducts: async () => {
    const { data } = await api.get('/products');
    return data.map(enrich);
  },

  getProductById: async (id) => {
    const { data } = await api.get(`/products/${id}`);
    return enrich(data);
  },

  getCategories: async () => {
    const { data } = await api.get('/products/categories');
    return ['all', ...data];
  },
};
