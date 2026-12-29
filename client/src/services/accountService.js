import apiClient from './api';

/**
 * Customer account and address API helpers (Phase 8 backend integration).
 * Endpoints enforce JWT authentication and customer ownership on the server.
 */
export async function fetchMyAccount() {
  const response = await apiClient.get('/account');
  return response.data;
}

export async function updateMyAccount(payload) {
  const response = await apiClient.patch('/account', payload);
  return response.data;
}

export async function fetchMyAddresses() {
  const response = await apiClient.get('/addresses');
  return response.data;
}

export async function createAddress(payload) {
  const response = await apiClient.post('/addresses', payload);
  return response.data;
}

export async function setDefaultAddress(addressId) {
  const response = await apiClient.patch(
    `/addresses/${encodeURIComponent(addressId)}`,
    { isDefault: true }
  );
  return response.data;
}

export async function deleteAddress(addressId) {
  const response = await apiClient.delete(
    `/addresses/${encodeURIComponent(addressId)}`
  );
  return response.data;
}
