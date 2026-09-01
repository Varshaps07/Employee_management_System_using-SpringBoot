package com.example.crudboot.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.crudboot.dto.EmployeeDTO;
import com.example.crudboot.entity.Employee;
import com.example.crudboot.service.employeeService;

import jakarta.validation.Valid;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/employees")
public class EmployeeRestController {

    @Autowired
    private employeeService service;

    // CREATE
    @PostMapping
    public Employee saveEmployee(@Valid @RequestBody EmployeeDTO dto) {
        return service.saveEmployee(dto);
    }

    // READ ALL
    @GetMapping
    public List<Employee> getAllEmployees() {
        return service.getAllEmployees();
    }

    // READ BY ID
    @GetMapping("/{id}")
    public Employee getEmployeeById(@PathVariable Integer id) {
        return service.getEmployeeById(id);
    }

  
 // UPDATE
    @PutMapping("/{id}")
    public Employee updateEmployee(@PathVariable Integer id,
                                   @Valid @RequestBody EmployeeDTO dto) {

        return service.updateEmployee(id, dto);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public String deleteEmployee(@PathVariable Integer id) {
        return service.deleteEmployee(id);
    }
}