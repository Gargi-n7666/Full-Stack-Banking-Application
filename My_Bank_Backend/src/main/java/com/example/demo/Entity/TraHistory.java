
package com.example.demo.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.JoinColumn;

@Entity
@Table(name = "tra_history")
public class TraHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer tid;

    private String traType;

    private Double traAmount;

    private String traDate;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "customer_id")
    private Bank_Customer customer;

    public TraHistory() {

    }

    public TraHistory(String traType, Double traAmount, String traDate) {
        this.traType = traType;
        this.traAmount = traAmount;
        this.traDate = traDate;
    }

    public Integer getTid() {
        return tid;
    }

    public void setTid(Integer tid) {
        this.tid = tid;
    }

    public String getTraType() {
        return traType;
    }

    public void setTraType(String traType) {
        this.traType = traType;
    }

    public Double getTraAmount() {
        return traAmount;
    }

    public void setTraAmount(Double traAmount) {
        this.traAmount = traAmount;
    }

    public String getTraDate() {
        return traDate;
    }

    public void setTraDate(String traDate) {
        this.traDate = traDate;
    }

    public Bank_Customer getCustomer() {
        return customer;
    }

    public void setCustomer(Bank_Customer customer) {
        this.customer = customer;
    }
}
