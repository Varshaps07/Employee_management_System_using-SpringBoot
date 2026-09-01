import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import EmployeeForm from '../components/EmployeeForm'
import { api } from '../services/api'

export default function AddEmployee() {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })
  const navigate = useNavigate()

  const handleSubmit = async (payload) => {
    try {
      setLoading(true)
      await api.createEmployee(payload)
      setMessage({ type: 'success', text: 'Employee added successfully.' })
      navigate('/')
    } catch (error) {
      setMessage({ type: 'error', text: error.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-shell">
      <section className="panel form-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Create</p>
            <h2>Add a new employee</h2>
          </div>
          <button type="button" className="secondary-btn" onClick={() => navigate('/')}>
            Back to list
          </button>
        </div>

        {message.text ? <div className={`notice ${message.type}`}>{message.text}</div> : null}
        <EmployeeForm onSubmit={handleSubmit} submitLabel="Save Employee" isLoading={loading} mode="add" />
      </section>
    </div>
  )
}
