
package com.example.demo.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.Entity.Bank_Customer;
import com.example.demo.Entity.TraHistory;
import com.example.demo.Repository.Bank_repository;
import com.example.demo.Repository.TransactionHistoryRepo;

import jakarta.transaction.Transactional;

@Service
public class Bank_ServiceImpl implements Bank_Service {

    @Autowired
    private Bank_repository bankRepository;

    @Autowired
    private TransactionHistoryRepo traHistoryRepository;

    @Override
    public Bank_Customer register(Bank_Customer customer) {

        if (bankRepository.existsByUsername(customer.getUsername())) {
            throw new RuntimeException("Username already exists");
        }

        Long accountNumber;

        do {
            accountNumber = ThreadLocalRandom.current()
                    .nextLong(1_000_000_000L, 10_000_000_000L);

        } while (bankRepository.existsByAccno(accountNumber));

        customer.setAccno(accountNumber);

        if (customer.getBalance() == null) {
            customer.setBalance(0.0);
        }

        return bankRepository.save(customer);
    }

    @Override
    public Bank_Customer login(String username, String password) {

        Bank_Customer customer = bankRepository.findByUsername(username);

        if (customer == null) {
            throw new RuntimeException("Customer not found");
        }

        if (!customer.getPassword().equals(password)) {
            throw new RuntimeException("Invalid password");
        }

        return customer;
    }

    @Override
    public Bank_Customer getProfile(Integer id) {

        return bankRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found"));
    }

    @Override
    @Transactional
    public Bank_Customer deposit(Integer id, Double amount) {

        if (amount == null || amount <= 0) {
            throw new RuntimeException("Deposit amount must be greater than zero");
        }

        Bank_Customer customer = bankRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        double currentBalance = customer.getBalance() == null
                ? 0.0
                : customer.getBalance();

        customer.setBalance(currentBalance + amount);

        TraHistory transaction = new TraHistory();
        transaction.setTraType("DEPOSIT");
        transaction.setTraAmount(amount);
        transaction.setTraDate(LocalDateTime.now().toString());
        transaction.setCustomer(customer);

        traHistoryRepository.save(transaction);

        return bankRepository.save(customer);
    }

    @Override
    @Transactional
    public Bank_Customer withdraw(Integer id, Double amount) {

        if (amount == null || amount <= 0) {
            throw new RuntimeException("Withdrawal amount must be greater than zero");
        }

        Bank_Customer customer = bankRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        if (customer.getBalance() == null || customer.getBalance() < amount) {
            throw new RuntimeException("Insufficient balance");
        }

        customer.setBalance(customer.getBalance() - amount);

        TraHistory transaction = new TraHistory();
        transaction.setTraType("WITHDRAW");
        transaction.setTraAmount(amount);
        transaction.setTraDate(LocalDateTime.now().toString());
        transaction.setCustomer(customer);

        traHistoryRepository.save(transaction);

        return bankRepository.save(customer);
    }

    @Override
    public List<TraHistory> getTransactionHistory(Integer id) {

        Bank_Customer customer = bankRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        return customer.getTlist();
    }
}
