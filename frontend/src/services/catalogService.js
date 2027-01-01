import { apiRequest } from './apiClient.js';

export const catalogService = {
  getSiteConfig: () => apiRequest('/catalog/config'),
  getProducts: () => apiRequest('/catalog/products'),
  getTravelPackages: () => apiRequest('/catalog/travel-packages'),
  getRoomCategories: () => apiRequest('/catalog/room-categories'),
  getArticles: (category = '') =>
    apiRequest(`/catalog/articles${category ? `?category=${encodeURIComponent(category)}` : ''}`),
  getArticleBySlug: (slug) => apiRequest(`/catalog/articles/${encodeURIComponent(slug)}`),
};
