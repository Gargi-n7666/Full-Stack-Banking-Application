
package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Entity.Bank_Admin;

public interface Bank_Admin_Repository extends JpaRepository<Bank_Admin, Integer> {

    Bank_Admin findByUsername(String username);

    boolean existsByUsername(String username);
}
