
package com.example.demo.Service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.DTO.AdminAccountDTO;
import com.example.demo.Entity.Bank_Admin;
import com.example.demo.Entity.Bank_Customer;
import com.example.demo.Repository.Bank_Admin_Repository;
import com.example.demo.Repository.Bank_repository;

@Service
public class Bank_Admin_ServiceImpl implements Bank_Admin_Service {

    @Autowired
    private Bank_Admin_Repository adminRepository;

    @Autowired
    private Bank_repository bankRepository;

    // Admin Login
    @Override
    public Bank_Admin login(String username, String password) {

        Bank_Admin admin = adminRepository.findByUsername(username);

        if (admin == null) {
            throw new RuntimeException("Admin not found");
        }

        if (!admin.getPassword().equals(password)) {
            throw new RuntimeException("Invalid password");
        }

        return admin;
    }

    // Get All Customers
    @Override
    public List<Bank_Customer> getAllCustomers() {

        return bankRepository.findAll();
    }

    // Get Customer By ID
    @Override
    public Bank_Customer getCustomerById(Integer id) {

        return bankRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found"));
    }

    // Update Customer
    @Override
    public Bank_Customer updateCustomer(Integer id, Bank_Customer customer) {

        Bank_Customer existingCustomer = bankRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        existingCustomer.setName(customer.getName());
        existingCustomer.setDob(customer.getDob());
        existingCustomer.setContact(customer.getContact());
        existingCustomer.setAge(customer.getAge());
        existingCustomer.setGender(customer.getGender());
        existingCustomer.setAccountType(customer.getAccountType());

        return bankRepository.save(existingCustomer);
    }

    // Get All Bank Accounts
    @Override
    public List<AdminAccountDTO> getAllAccounts() {

        List<Bank_Customer> customers = bankRepository.findAll();

        return customers.stream()
                .map(customer -> new AdminAccountDTO(
                        customer.getId(),
                        customer.getName(),
                        customer.getAccno(),
                        customer.getAccountType(),
                        customer.getBalance(),
                        customer.getContact()
                ))
                .collect(Collectors.toList());
    }

    // Get Account By Account Number
    @Override
    public AdminAccountDTO getAccountByAccno(Long accno) {

        Bank_Customer customer = bankRepository.findByAccno(accno);

        if (customer == null) {
            throw new RuntimeException("Account not found");
        }

        return new AdminAccountDTO(
                customer.getId(),
                customer.getName(),
                customer.getAccno(),
                customer.getAccountType(),
                customer.getBalance(),
                customer.getContact()
        );
    }
}
