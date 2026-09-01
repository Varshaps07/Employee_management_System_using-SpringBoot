import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../services/api'
import { logout } from '../auth'

export default function EmployeeList() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })
  const navigate = useNavigate()

  const loadEmployees = async () => {
    try {
      setLoading(true)
      const data = await api.getEmployees()
      setEmployees(data)
    } catch (error) {
      setMessage({ type: 'error', text: error.message })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadEmployees()
  }, [])

  const stats = useMemo(() => {
    // const totalSalary = employees.reduce((sum, employee) => sum + Number(employee.salary || 0), 0)
    return {
      total: employees.length,
      // averageSalary: employees.length ? Math.round(totalSalary / employees.length) : 0,
    }
  }, [employees])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this employee?')) return

    try {
      setLoading(true)
      await api.deleteEmployee(id)
      setMessage({ type: 'success', text: 'Employee deleted successfully.' })
      await loadEmployees()
    } catch (error) {
      setMessage({ type: 'error', text: error.message })
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (value) => {
    if (!value) return '—'
    return value.split('-').reverse().join('/')
  }

  return (
    <div className="app-shell">
      <header className="hero-panel compact-header">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Employee Management System</h1>
        </div>
        <div className="stats-card stats-actions">
          <div>
            <span className="stat-label">Total Employees</span>
            <strong>{stats.total}</strong>
          </div>
          <button
            type="button"
            className="secondary-btn logout-btn"
            onClick={() => {
              if (window.confirm('Are you sure you want to logout?')) {
                logout()
                navigate('/login')
              }
            }}
          >
            Logout
          </button>
        </div>
      </header>

      {message.text ? <div className={`notice ${message.type}`}>{message.text}</div> : null}

      <section className="panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Directory</p>
            <h2>Employee records</h2>
          </div>
          <button type="button" className="primary-btn" onClick={() => navigate('/add')}>
            + Add Employee
          </button>
        </div>

        {loading && employees.length === 0 ? (
          <div className="empty-state">Loading employees...</div>
        ) : employees.length === 0 ? (
          <div className="empty-state">No employees to display yet.</div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Dept</th>
                  <th>Mobile</th>
                  <th>Salary</th>
                  <th>DOJ</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee) => (
                  <tr key={employee.id}>
                    <td>{employee.name}</td>
                    <td>{employee.dept}</td>
                    <td>{employee.mobile}</td>
                    <td>₹{employee.salary}</td>
                    <td>{formatDate(employee.doj)}</td>
                    <td>
                      <div className="action-group">
                        <button type="button" className="link-btn" onClick={() => navigate(`/view/${employee.id}`)}>
                          View
                        </button>
                        <button type="button" className="link-btn" onClick={() => navigate(`/edit/${employee.id}`)}>
                          Edit
                        </button>
                        <button type="button" className="link-btn danger" onClick={() => handleDelete(employee.id)}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}
