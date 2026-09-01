import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api } from '../services/api'

export default function ViewEmployee() {
  const [employee, setEmployee] = useState(null)
  const [loading, setLoading] = useState(false)
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    const loadEmployee = async () => {
      try {
        setLoading(true)
        const data = await api.getEmployees()
        const found = data.find((item) => item.id === Number(id))
        setEmployee(found || null)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    loadEmployee()
  }, [id])

  const formatDate = (value) => {
    if (!value) return '—'
    return value.split('-').reverse().join('/')
  }

  if (loading) {
    return <div className="app-shell"><section className="panel"><div className="empty-state">Loading employee...</div></section></div>
  }

  if (!employee) {
    return <div className="app-shell"><section className="panel"><div className="empty-state">Employee not found.</div></section></div>
  }

  return (
    <div className="app-shell">
      <section className="panel detail-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Details</p>
            <h2>{employee.name}</h2>
          </div>
          <div className="action-group">
            <button type="button" className="secondary-btn" onClick={() => navigate('/')}>
              Back
            </button>
            <button type="button" className="primary-btn" onClick={() => navigate(`/edit/${employee.id}`)}>
              Edit
            </button>
          </div>
        </div>

        <div className="detail-grid">
          <div><span className="detail-label">Department</span><strong>{employee.dept}</strong></div>
          <div><span className="detail-label">Mobile</span><strong>{employee.mobile}</strong></div>
          <div><span className="detail-label">Salary</span><strong>₹{employee.salary}</strong></div>
          <div><span className="detail-label">Date of Joining</span><strong>{formatDate(employee.doj)}</strong></div>
        </div>
      </section>
    </div>
  )
}
