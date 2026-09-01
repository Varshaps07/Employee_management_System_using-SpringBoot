package com.example.crudboot.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class EmployeeDTO {

    @NotBlank(message = "Name is required")
    @Size(min = 3, max = 30, message = "Name should contain 3 to 30 characters")
    private String name;

    @NotNull(message = "Mobile number is required")
    @Pattern(regexp = "^[6-9][0-9]{9}$",
             message = "Enter a valid 10-digit mobile number")
    private String mobile;

    @NotNull(message = "Salary is required")
    @Positive(message = "Salary must be greater than 0")
    private Integer salary;

    @NotBlank(message = "Department is required")
    private String dept;

    @NotNull(message = "Date of joining is required")
    private LocalDate doj;
}