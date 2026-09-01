import { Outlet, useNavigate } from 'react-router-dom'
import './App.css'
import { getCurrentUser, logout } from './auth'

function App() {
  const navigate = useNavigate()
  const user = getCurrentUser()

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout()
      alert('You have been logged out successfully.')
      navigate('/login')
    }
  }

  return (
    <div className="app-layout">
      <header className="app-topbar">
        <div className="brand">
          <h1>Employee Management</h1>
        </div>
        <div className="topbar-actions">
          {user ? <span className="user-tag">Hi, {user.username}</span> : null}
          <button type="button" className="secondary-btn logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>
      <Outlet />
    </div>
  )
}

export default App
