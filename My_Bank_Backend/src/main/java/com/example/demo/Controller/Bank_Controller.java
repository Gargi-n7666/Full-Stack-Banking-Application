
package com.example.demo.Controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Entity.Bank_Customer;
import com.example.demo.Service.Bank_Service;

@RestController
@RequestMapping("/api/bank")
@CrossOrigin(origins = "http://localhost:5173")
public class Bank_Controller {

    @Autowired
    private Bank_Service bankService;

    @PostMapping("/register")
    public ResponseEntity<Bank_Customer> register(
            @RequestBody Bank_Customer customer) {

        Bank_Customer savedCustomer = bankService.register(customer);
        return ResponseEntity.ok(savedCustomer);
    }

    @PostMapping("/login")
    public ResponseEntity<Bank_Customer> login(
            @RequestBody Bank_Customer customer) {

        Bank_Customer loggedInCustomer = bankService.login(
                customer.getUsername(),
                customer.getPassword()
        );

        return ResponseEntity.ok(loggedInCustomer);
    }

    @GetMapping("/profile/{id}")
    public ResponseEntity<Bank_Customer> getProfile(
            @PathVariable Integer id) {

        Bank_Customer customer = bankService.getProfile(id);
        return ResponseEntity.ok(customer);
    }

    @PostMapping("/deposit/{id}")
    public ResponseEntity<Bank_Customer> deposit(
            @PathVariable Integer id,
            @RequestBody Map<String, Double> request) {

        Bank_Customer updatedCustomer = bankService.deposit(
                id,
                request.get("amount")
        );

        return ResponseEntity.ok(updatedCustomer);
    }

    @PostMapping("/withdraw/{id}")
    public ResponseEntity<Bank_Customer> withdraw(
            @PathVariable Integer id,
            @RequestBody Map<String, Double> request) {

        Bank_Customer updatedCustomer = bankService.withdraw(
                id,
                request.get("amount")
        );

        return ResponseEntity.ok(updatedCustomer);
    }

    @GetMapping("/transactions/{id}")
    public ResponseEntity<?> getTransactionHistory(
            @PathVariable Integer id) {

        return ResponseEntity.ok(
                bankService.getTransactionHistory(id)
        );
    }
}
