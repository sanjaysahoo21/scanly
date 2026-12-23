/**
 * Auth API Service
 * Handles all calls to the backend auth endpoints.
 * Stores the JWT token in localStorage after login/register.
 */

const BASE_URL = '/api/v1'
const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === 'true'
const DEMO_USER = {
  userId: 'demo-user',
  email: 'demo@scanly.local',
  fullName: 'Alex Morgan',
  role: 'ADMIN',
  expiresAt: '2099-12-31T23:59:59Z',
}
const DEMO_TOKEN = 'local-demo-token'

/**
 * Register a new user + organization.
 * Returns { userId, email, role, token, expiresAt }
 */
export async function register({ email, password, fullName, organizationName }) {
  if (DEMO_MODE) return { ...DEMO_USER, email, fullName, token: DEMO_TOKEN }

  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, fullName, organizationName }),
  })

  const data = await res.json()

  if (!res.ok) {
    throw new Error(data.message || 'Registration failed')
  }

  // Save token to localStorage
  localStorage.setItem('token', data.token)
  localStorage.setItem('user', JSON.stringify({
    userId: data.userId,
    email: data.email,
    role: data.role,
    expiresAt: data.expiresAt,
  }))

  return data
}

/**
 * Login an existing user.
 * Returns { userId, email, role, token, expiresAt }
 */
export async function login({ email, password }) {
  if (DEMO_MODE) return { ...DEMO_USER, token: DEMO_TOKEN }

  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })

  const data = await res.json()

  if (!res.ok) {
    throw new Error(data.message || 'Invalid email or password')
  }

  // Save token to localStorage
  localStorage.setItem('token', data.token)
  localStorage.setItem('user', JSON.stringify({
    userId: data.userId,
    email: data.email,
    role: data.role,
    expiresAt: data.expiresAt,
  }))

  return data
}

/**
 * Logout — clear stored token and user info.
 */
export function logout() {
  if (DEMO_MODE) return
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

/**
 * Get the stored JWT token.
 */
export function getToken() {
  if (DEMO_MODE) return DEMO_TOKEN
  return localStorage.getItem('token')
}

/**
 * Get the stored user info.
 */
export function getUser() {
  if (DEMO_MODE) return DEMO_USER
  const user = localStorage.getItem('user')
  try {
    return user ? JSON.parse(user) : null
  } catch {
    logout()
    return null
  }
}

/**
 * Check if the user is currently logged in.
 */
export function isLoggedIn() {
  if (DEMO_MODE) return true
  const user = getUser()
  if (!getToken() || !user?.expiresAt || new Date(user.expiresAt).getTime() <= Date.now()) {
    logout()
    return false
  }
  return true
}
