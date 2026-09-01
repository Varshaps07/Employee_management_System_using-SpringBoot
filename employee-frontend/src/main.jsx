import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import EmployeeList from './pages/EmployeeList'
import AddEmployee from './pages/AddEmployee'
import ViewEmployee from './pages/ViewEmployee'
import EditEmployee from './pages/EditEmployee'
import LoginPage from './pages/LoginPage'
import ProtectedRoute from './components/ProtectedRoute'
import GuestRoute from './components/GuestRoute'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<App />}>
            <Route index element={<EmployeeList />} />
            <Route path="add" element={<AddEmployee />} />
            <Route path="view/:id" element={<ViewEmployee />} />
            <Route path="edit/:id" element={<EditEmployee />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
