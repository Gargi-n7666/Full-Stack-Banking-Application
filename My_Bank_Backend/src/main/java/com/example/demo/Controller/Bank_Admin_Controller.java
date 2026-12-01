
package com.example.demo.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.DTO.AdminAccountDTO;
import com.example.demo.Entity.Bank_Admin;
import com.example.demo.Entity.Bank_Customer;
import com.example.demo.Service.Bank_Admin_Service;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class Bank_Admin_Controller {

    @Autowired
    private Bank_Admin_Service adminService;

    // Admin Login
    @PostMapping("/login")
    public ResponseEntity<Bank_Admin> login(@RequestBody Bank_Admin admin) {

        Bank_Admin loggedInAdmin = adminService.login(
                admin.getUsername(),
                admin.getPassword()
        );

        return ResponseEntity.ok(loggedInAdmin);
    }

    // Get All Customers
    @GetMapping("/customers")
    public ResponseEntity<List<Bank_Customer>> getAllCustomers() {

        return ResponseEntity.ok(adminService.getAllCustomers());
    }

    // Get Customer By ID
    @GetMapping("/customer/{id}")
    public ResponseEntity<Bank_Customer> getCustomerById(
            @PathVariable Integer id) {

        return ResponseEntity.ok(adminService.getCustomerById(id));
    }

    // Update Customer
    @PutMapping("/customer/update/{id}")
    public ResponseEntity<Bank_Customer> updateCustomer(
            @PathVariable Integer id,
            @RequestBody Bank_Customer customer) {

        return ResponseEntity.ok(
                adminService.updateCustomer(id, customer)
        );
    }

    // Get All Bank Accounts
    @GetMapping("/accounts")
    public ResponseEntity<List<AdminAccountDTO>> getAllAccounts() {

        return ResponseEntity.ok(adminService.getAllAccounts());
    }

    // Get Account By Account Number
    @GetMapping("/accounts/{accno}")
    public ResponseEntity<AdminAccountDTO> getAccountByAccno(
            @PathVariable Long accno) {

        return ResponseEntity.ok(
                adminService.getAccountByAccno(accno)
        );
    }
}
