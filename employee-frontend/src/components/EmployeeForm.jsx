import { useEffect, useState } from 'react'

const emptyForm = {
  name: '',
  mobile: '',
  salary: '',
  dept: '',
  doj: '',
}

function validateEmployee(data) {
  const name = String(data.name ?? '').trim()
  const mobile = String(data.mobile ?? '').trim()
  const salary = Number(data.salary)
  const dept = String(data.dept ?? '').trim()
  const doj = data.doj || ''

  if (name.length < 3) return 'Name must be at least 3 characters long.'
  if (!/^[6-9]\d{9}$/.test(mobile)) return 'Enter a valid 10-digit Indian mobile number.'
  if (!Number.isFinite(salary) || salary <= 0) return 'Salary must be greater than 0.'
  if (dept.length < 2) return 'Department is required.'
  if (!doj) return 'Please select the date of joining.'

  return ''
}

export default function EmployeeForm({ initialValues, onSubmit, submitLabel, isLoading, mode }) {
  const [formData, setFormData] = useState(emptyForm)
  const [error, setError] = useState('')

  useEffect(() => {
    setFormData({
      name: initialValues?.name ?? '',
      mobile: initialValues?.mobile != null ? String(initialValues.mobile) : '',
      salary: initialValues?.salary != null ? String(initialValues.salary) : '',
      dept: initialValues?.dept ?? '',
      doj: initialValues?.doj ?? '',
    })
    setError('')
  }, [initialValues])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationMessage = validateEmployee(formData)
    if (validationMessage) {
      setError(validationMessage)
      return
    }

    onSubmit({
      ...formData,
      name: formData.name.trim(),
      mobile: formData.mobile.trim(),
      dept: formData.dept.trim(),
      salary: Number(formData.salary),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="employee-form">
      {error ? <div className="notice error">{error}</div> : null}

      <label>
        Full Name
        <input name="name" value={formData.name} onChange={handleChange} placeholder="Enter full name" />
      </label>
      <label>
        Mobile
        <input name="mobile" value={formData.mobile} onChange={handleChange} placeholder="10-digit mobile" />
      </label>
      <label>
        Salary
        <input name="salary" type="number" value={formData.salary} onChange={handleChange} placeholder="Salary" />
      </label>
      <label>
        Department
        <input name="dept" value={formData.dept} onChange={handleChange} placeholder="Department" />
      </label>
      <label>
        Date of Joining
        <input name="doj" type="date" value={formData.doj} onChange={handleChange} />
      </label>

      <button type="submit" className="primary-btn" disabled={isLoading}>
        {isLoading ? 'Saving...' : submitLabel}
      </button>
    </form>
  )
}
