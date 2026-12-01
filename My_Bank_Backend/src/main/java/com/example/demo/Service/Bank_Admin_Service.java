
package com.example.demo.Service;

import java.util.List;

import com.example.demo.DTO.AdminAccountDTO;
import com.example.demo.Entity.Bank_Admin;
import com.example.demo.Entity.Bank_Customer;

public interface Bank_Admin_Service {

    // Admin Login
    Bank_Admin login(String username, String password);

    // Customer Management
    List<Bank_Customer> getAllCustomers();

    Bank_Customer getCustomerById(Integer id);

    Bank_Customer updateCustomer(Integer id, Bank_Customer customer);

    // Account Management
    List<AdminAccountDTO> getAllAccounts();

    AdminAccountDTO getAccountByAccno(Long accno);

}
