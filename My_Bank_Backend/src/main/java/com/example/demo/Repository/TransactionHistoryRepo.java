package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Entity.TraHistory;

public interface TransactionHistoryRepo  extends JpaRepository<TraHistory, Integer>{
	

}
