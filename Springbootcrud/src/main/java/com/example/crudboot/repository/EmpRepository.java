package com.example.crudboot.repository;

//import org.aspectj.apache.bcel.util.Repository;
import org.springframework.data.jpa.repository.JpaRepository;


import com.example.crudboot.entity.Employee;

public interface EmpRepository  extends JpaRepository<Employee, Integer>{
	
	

}
