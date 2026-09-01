//package com.example.crudboot.controller;
//
//import java.util.List;
//
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Controller;
//import org.springframework.ui.ModelMap;
//import org.springframework.web.bind.annotation.GetMapping;
//import org.springframework.web.bind.annotation.PathVariable;
//import org.springframework.web.bind.annotation.PostMapping;
//import org.springframework.web.servlet.mvc.support.RedirectAttributes;
//
//import com.example.crudboot.entity.Employee;
//import com.example.crudboot.repository.EmpRepository;
//@Controller
//public class Mycontroller {
//	@Autowired
//	EmpRepository  repository;
//
//	@GetMapping("/")
//	public String Mainpage() {
//		return "Main.html";
//	}
//	
//	@GetMapping("/main")
//	public String backpage() {
//		return "Main.html";
//	}
//	
//	
//	@GetMapping("/add")
//	public String loadadd() {
//		
//		return "Add.html";
//	}
//	
//	@PostMapping("/add")
//		public String add(Employee emp,RedirectAttributes attributes) {
//		repository.save(emp);
//		attributes.addFlashAttribute("message","Data added Successfully!!");
//		return "redirect:/";
//		}
//	
//	
//     @GetMapping("/view")
//	public String manage( ModelMap map,RedirectAttributes attributes) {
//    	List<Employee> emplist= repository.findAll();
//    	if(emplist.isEmpty()) {
//    		attributes.addFlashAttribute("message","no records present");
//    		return "redirect:main";
//    	}
//    	map.put("list",emplist);
//		return "View.html";
//	}
//     
//     
// 	@GetMapping("/delete/{id}")
//	public String delete(@PathVariable Integer id,RedirectAttributes attributes) {
//	repository.deleteById(id);
//	attributes.addFlashAttribute("message","Data added Successfully!!");
//	return "redirect:/view";
//	}
// 	
//	@GetMapping("/edit/{id}")
//	public String edit(@PathVariable Integer id,ModelMap map) {
//		Employee emps=repository.findById(id).get();
//	   map.put("emps", emps);
//       return "Edit.html";
//	}
//	@PostMapping("/update")
//	public String update(Employee emp,RedirectAttributes attributes) {
//	repository.save(emp);
//	attributes.addFlashAttribute("message","record updated Successfully!!");
//	return "redirect:/view";
//	}
//
//}
