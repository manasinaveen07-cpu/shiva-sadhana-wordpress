import { apiRequest } from './apiClient.js';

export const submissionService = {
  submitForm: (payload) =>
    apiRequest('/submissions', {
      method: 'POST',
      body: payload,
    }),

  trackByRef: (ref) =>
    apiRequest(`/submissions/track?ref=${encodeURIComponent(ref)}`),
};
