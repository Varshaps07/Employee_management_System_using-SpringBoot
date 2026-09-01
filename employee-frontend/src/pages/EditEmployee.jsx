import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import EmployeeForm from '../components/EmployeeForm'
import { api } from '../services/api'

export default function EditEmployee() {
  const [employee, setEmployee] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    const loadEmployee = async () => {
      setLoading(true)
      try {
        const data = await api.getEmployeeById(Number(id))
        setEmployee(data || null)
      } catch (error) {
        console.error(error)
        setMessage({ type: 'error', text: error.message })
      } finally {
        setLoading(false)
      }
    }

    loadEmployee()
  }, [id])

  const handleSubmit = async (payload) => {
    try {
      setSubmitting(true)
      setMessage({ type: '', text: '' })
      await api.updateEmployee(Number(id), payload)
      navigate(`/view/${id}`)
    } catch (error) {
      console.error(error)
      setMessage({ type: 'error', text: error.message })
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className="app-shell"><section className="panel"><div className="empty-state">Loading employee...</div></section></div>
  }

  if (!employee) {
    return <div className="app-shell"><section className="panel"><div className="empty-state">Employee not found.</div></section></div>
  }

  return (
    <div className="app-shell">
      <section className="panel form-panel">
        <div className="panel-heading">
          <div>
            <h2>Update employee</h2>
          </div>
          <button type="button" className="secondary-btn" onClick={() => navigate(`/view/${id}`)}>
            Cancel
          </button>
        </div>

        {message.text ? <div className={`notice ${message.type}`}>{message.text}</div> : null}

        <EmployeeForm
          initialValues={employee}
          onSubmit={handleSubmit}
          submitLabel="Update"
          isLoading={submitting}
          mode="edit"
        />
      </section>
    </div>
  )
}
