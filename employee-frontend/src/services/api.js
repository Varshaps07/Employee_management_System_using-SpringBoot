import axios from 'axios'

const API_BASE = '/api/employees'

const client = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
})

async function request(config)
{
  try {
    const response = await client.request(config)
    return response.data
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || error.message || 'Request failed'
      throw new Error(message)
    }
    throw error
  }
}

export const api = {
  getEmployees: () => request({ method: 'get', url: '' }),
  getEmployeeById: (id) => request({ method: 'get', url: `/${id}` }),
  createEmployee: (employee) => request({ method: 'post', url: '', data: employee }),
  updateEmployee: (id, employee) => request({ method: 'put', url: `/${id}`, data: employee }),
  deleteEmployee: (id) => request({ method: 'delete', url: `/${id}` }),
}
