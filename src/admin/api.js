const API_BASE = '/api/v1'

export function getAuthToken() {
  return localStorage.getItem('esspl_admin_token') || ''
}

export function setAuthToken(token) {
  if (token) localStorage.setItem('esspl_admin_token', token)
  else localStorage.removeItem('esspl_admin_token')
}

export async function apiFetch(endpoint, options = {}) {
  const token = getAuthToken()
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  }

  // Handle FormData where Content-Type shouldn't be application/json
  if (options.body instanceof FormData) {
    delete headers['Content-Type']
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers
  })

  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    throw new Error(data.error || `Request failed with status ${res.status}`)
  }

  return data
}
