import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../auth'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    try {
      await login(username, password)
      navigate('/')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-hero">
          <p className="eyebrow">Admin access</p>
          <h1>Welcome back</h1>
          <p className="login-copy">Enter the admin credentials to access the employee system.</p>
        </div>
        {error ? <div className="notice error login-error">{error}</div> : null}
        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            Username
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              autoComplete="username"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="admin"
              autoComplete="current-password"
            />
          </label>
          <button type="submit" className="primary-btn login-submit">
            Sign in
          </button>
        </form>
        <div className="login-footer">
          <span>Use <strong>admin</strong> / <strong>admin</strong></span>
        </div>
      </div>
    </div>
  )
}
