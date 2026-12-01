
package com.example.demo.Service;

import java.util.List;

import com.example.demo.Entity.Bank_Customer;
import com.example.demo.Entity.TraHistory;

public interface Bank_Service {

    Bank_Customer register(Bank_Customer customer);

    Bank_Customer login(String username, String password);

    Bank_Customer getProfile(Integer id);

    Bank_Customer deposit(Integer id, Double amount);

    Bank_Customer withdraw(Integer id, Double amount);

    List<TraHistory> getTransactionHistory(Integer id);
}
