// Leave VITE_API_URL empty for the Vite proxy in local development.
// All authenticated requests include the HTTP-only paeko_session cookie.
const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export class ApiError extends Error {
  constructor(message, status, code) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

export async function apiRequest(path, { method = 'GET', body, signal } = {}) {
  let response;
  try {
    const options = { method, credentials: 'include', signal };
    if (body !== undefined && method !== 'GET' && method !== 'HEAD') {
      options.headers = { 'Content-Type': 'application/json' };
      options.body = JSON.stringify(body);
    }
    response = await fetch(API_BASE + path, options);
  } catch (error) {
    if (error.name === 'AbortError') throw error;
    throw new ApiError('Unable to reach Paeko. Check your connection and try again.', 0);
  }

  if (response.status === 401) window.dispatchEvent(new Event('paeko:expired'));
  if (response.status === 429) throw new ApiError('Too many attempts. Please wait before trying again.', 429);
  const text = await response.text();
  let payload = {};

  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      throw new ApiError('Unexpected response from the server.', response.status);
    }
  }

  if (!response.ok || payload.status === 'error' || payload.success === false) {
    throw new ApiError(
      payload.message || payload.error || 'Something went wrong. Please try again.',
      response.status,
      payload.code,
    );
  }

  return payload.data ?? payload;
}

export const authApi = {
  requestOtp(email) {
    return apiRequest('/api/auth/request-otp', { method: 'POST', body: { email } });
  },
  verifyOtp(email, code) {
    return apiRequest('/api/auth/verify-otp', { method: 'POST', body: { email, code } });
  },
  me() {
    return apiRequest('/api/auth/me');
  },
  logout() {
    return apiRequest('/api/auth/logout', { method: 'POST' });
  },
};

// These routes are not implemented in the uploaded backend; the dashboard
// displays unavailable/empty states until a real wallet service exists.
const SUMMARY_PATH = import.meta.env.VITE_WALLET_SUMMARY_PATH;
const TRANSACTIONS_PATH = import.meta.env.VITE_WALLET_TRANSACTIONS_PATH;

export const walletApi = {
  hasSummary: Boolean(SUMMARY_PATH),
  hasTransactions: Boolean(TRANSACTIONS_PATH),
  summary(signal) {
    if (!SUMMARY_PATH) return Promise.resolve(null);
    return apiRequest(SUMMARY_PATH, { signal });
  },
  transactions(signal) {
    if (!TRANSACTIONS_PATH) return Promise.resolve([]);
    return apiRequest(TRANSACTIONS_PATH, { signal });
  },
};
