import { apiRequest, API_BASE_URL } from './apiClient.js';

export const adminService = {
  getOverview: (adminKey) =>
    apiRequest('/admin/overview', {
      headers: { 'x-admin-key': adminKey },
    }),

  listSubmissions: (adminKey, { type = '', status = '', search = '', page = 1 } = {}) => {
    const params = new URLSearchParams();
    if (type) params.set('type', type);
    if (status) params.set('status', status);
    if (search) params.set('search', search);
    params.set('page', String(page));
    return apiRequest(`/admin/submissions?${params.toString()}`, {
      headers: { 'x-admin-key': adminKey },
    });
  },

  updateSubmission: (adminKey, id, payload) =>
    apiRequest(`/admin/submissions/${id}`, {
      method: 'PATCH',
      headers: { 'x-admin-key': adminKey },
      body: payload,
    }),

  updateSettings: (adminKey, payload) =>
    apiRequest('/admin/settings', {
      method: 'PUT',
      headers: { 'x-admin-key': adminKey },
      body: payload,
    }),

  createArticle: (adminKey, payload) =>
    apiRequest('/admin/articles', {
      method: 'POST',
      headers: { 'x-admin-key': adminKey },
      body: payload,
    }),

  deleteArticle: (adminKey, id) =>
    apiRequest(`/admin/articles/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-key': adminKey },
    }),

  getExportUrl: (adminKey, type = '') => {
    const params = new URLSearchParams({ adminKey });
    if (type) params.set('type', type);
    return `${API_BASE_URL}/admin/submissions/export?${params.toString()}`;
  },
};
