import apiClient from './api';

/**
 * Normalizes an email or mobile login identifier without mutating user passwords.
 * @param {string} rawIdentifier
 * @returns {string}
 */
function normalizeIdentifier(rawIdentifier) {
  const trimmed = String(rawIdentifier || '').trim();
  if (trimmed.includes('@')) {
    return trimmed.toLowerCase();
  }
  return trimmed.replace(/[^\d+]/g, '');
}

/**
 * Calls the configured backend login endpoint (`POST /api/v1/auth/login`).
 * Backend enforcement and HTTP-only session/JWT handling are implemented in Phase 8.
 */
export async function loginCustomer({ identifier, password, rememberMe = false }) {
  const response = await apiClient.post('/auth/login', {
    identifier: normalizeIdentifier(identifier),
    password,
    rememberMe: Boolean(rememberMe),
  });

  return response.data;
}

/**
 * Calls the configured backend registration endpoint (`POST /api/v1/auth/register`).
 * Passwords are never persisted client-side; backend validation and hashing apply in Phase 8.
 */
export async function registerCustomer({
  fullName,
  mobile,
  email,
  password,
  acceptedTerms,
}) {
  const response = await apiClient.post('/auth/register', {
    name: String(fullName || '').trim(),
    mobile: normalizeIdentifier(mobile),
    email: normalizeIdentifier(email),
    password,
    acceptedTerms: Boolean(acceptedTerms),
  });

  return response.data;
}
