const TOKEN_KEY = 'ems_admin_token'
const USER_KEY = 'ems_admin_user'

export function login(username, password) {
  return new Promise((resolve, reject) => {
    if (!username.trim() || !password.trim()) {
      reject(new Error('Username and password are required'))
      return
    }

    const normalizedUsername = username.trim().toLowerCase()
    const normalizedPassword = password.trim()

    if (normalizedUsername === 'admin' && normalizedPassword === 'admin') {
      localStorage.setItem(TOKEN_KEY, 'admin-session-token')
      localStorage.setItem(USER_KEY, JSON.stringify({ username: 'admin' }))
      resolve({ username: 'admin' })
      return
    }

    reject(new Error('Invalid username or password'))
  })
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem(TOKEN_KEY))
}

export function getCurrentUser() {
  const data = localStorage.getItem(USER_KEY)
  try {
    return data ? JSON.parse(data) : null
  } catch {
    return null
  }
}
