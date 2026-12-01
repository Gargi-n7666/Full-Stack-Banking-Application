
package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.Entity.Bank_Customer;

public interface Bank_repository extends JpaRepository<Bank_Customer, Integer> {

    Bank_Customer findByUsername(String username);

    Bank_Customer findByAccno(Long accno);

    boolean existsByUsername(String username);

    boolean existsByAccno(Long accno);
}
