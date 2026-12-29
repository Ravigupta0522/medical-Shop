import apiClient from './api';

/**
 * Customer-scoped order history helpers (Phase 8 backend integration).
 * Endpoints enforce JWT authentication and customer ownership on the server.
 */
export async function fetchMyOrders() {
  const response = await apiClient.get('/orders');
  return response.data;
}

export async function fetchMyOrderById(orderId) {
  const response = await apiClient.get(`/orders/${encodeURIComponent(orderId)}`);
  return response.data;
}
