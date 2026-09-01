# Employee Management System

This project is a full-stack Employee Management System built using React for the frontend and Spring Boot for the backend.

## Project idea
The application allows a user to:
- add an employee
- view all employees
- view one employee by id
- edit an employee
- delete an employee

The frontend is a React + Vite app, and the backend is a Spring Boot REST API connected to a MySQL database using Spring Data JPA.

## Tech stack
- Frontend: React, Vite, React Router
- Backend: Spring Boot, Spring Web, Spring Data JPA
- Validation: React form validation + Jakarta Bean Validation on backend
- Database: MySQL

## Project structure
- `employee-frontend/` → React UI
  - `src/pages/` → pages like Add, Edit, List, View
  - `src/components/EmployeeForm.jsx` → reusable form component
  - `src/services/api.js` → API helper for all HTTP calls
- `Springbootcrud/` → Spring Boot backend
  - `controller/` → exposes REST endpoints
  - `service/` → business logic
  - `dto/` → request validation model
  - `entity/` → JPA entity representing employee table
  - `repository/` → database CRUD operations
  - `resources/application.properties` → database and server configuration

## How the frontend and backend connect
The frontend uses `api.js` to send requests to the backend.

Example:
- `GET /api/employees` → fetch all employees
- `GET /api/employees/{id}` → fetch one employee
- `POST /api/employees` → create employee
- `PUT /api/employees/{id}` → update employee
- `DELETE /api/employees/{id}` → delete employee

The React app does not directly talk to the database. It communicates with Spring Boot REST APIs, and Spring Boot interacts with MySQL through JPA.

## Backend flow
The backend follows a standard layered architecture:

1. Controller receives the request
2. Controller validates the incoming DTO using `@Valid`
3. Service contains business logic
4. Repository performs DB operations with JPA
5. Entity maps to the database table

Example:
- `EmployeeRestController` receives `POST /api/employees`
- `EmployeeDTO` carries request data
- `employeeService.saveEmployee(dto)` converts DTO to `Employee` entity
- `EmpRepository.save(emp)` stores it in the database

## Validation
There are two layers of validation:

- Frontend validation in `EmployeeForm.jsx` gives instant user feedback
- Backend validation in `EmployeeDTO` is the real source of truth

The backend validation is authoritative because it protects the application from bad or incomplete data.

## UI flow
- List page shows all employees and supports View, Edit, Delete
- Add page uses the shared `EmployeeForm` in add mode
- Edit page loads the selected employee by id and pre-fills the form
- View page shows employee details in read-only format

## Why this project is useful for interviews
This project demonstrates:
- full-stack development
- REST API design
- React state management and routing
- Spring Boot controller-service-repository architecture
- JPA entity mapping
- request validation
- database-driven CRUD operations

## Run project locally
Backend:
```bash
cd Springbootcrud
./mvnw spring-boot:run
```

Frontend:
```bash
cd employee-frontend
npm install
npm run dev
```

## Interview answer summary
This project is a CRUD-based full-stack application where the React frontend sends HTTP requests to a Spring Boot REST backend. The backend receives requests in the controller, processes the business logic in the service layer, and stores or retrieves data through the repository using JPA entities. Validation is applied both on the frontend for user experience and on the backend for data integrity. The result is a clean and practical employee management system built using modern full-stack Java and React technologies.
