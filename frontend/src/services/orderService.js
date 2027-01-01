import { apiRequest } from './apiClient.js';

export const orderService = {
  createOrder: (payload) =>
    apiRequest('/orders', {
      method: 'POST',
      body: payload,
    }),
};
