package com.example.crudboot.service;
import com.example.crudboot.dto.EmployeeDTO;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.crudboot.entity.Employee;
import com.example.crudboot.repository.EmpRepository;

import jakarta.validation.Valid;

@Service
public class employeeService {

    @Autowired
    private EmpRepository repository;

    // Save Employee
    public Employee saveEmployee(EmployeeDTO dto) {

        Employee emp = new Employee();

        emp.setName(dto.getName());
        emp.setMobile(Long.parseLong(dto.getMobile()));
        emp.setSalary(dto.getSalary());
        emp.setDept(dto.getDept());
        emp.setDoj(dto.getDoj());

        return repository.save(emp);
    }

    // Get All Employees
    public List<Employee> getAllEmployees() {
        return repository.findAll();
    }

    // Get Employee By Id
    public Employee getEmployeeById(Integer id) {
        return repository.findById(id).orElse(null);
    }

    // Update Employee
    public Employee updateEmployee(Integer id, EmployeeDTO dto) {

        Employee emp = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        emp.setName(dto.getName());
        emp.setMobile(Long.parseLong(dto.getMobile()));
        emp.setSalary(dto.getSalary());
        emp.setDept(dto.getDept());
        emp.setDoj(dto.getDoj());

        return repository.save(emp);  
    }
    // Delete Employee
    public String deleteEmployee(Integer id) {
        repository.deleteById(id);
        return "Employee Deleted Successfully";
    }

}