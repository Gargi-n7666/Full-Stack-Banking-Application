
package com.example.demo.DTO;

public class AdminAccountDTO {

    private Integer id;
    private String name;
    private Long accno;
    private String accountType;
    private Double balance;
    private Long contact;

    public AdminAccountDTO() {
    }

    public AdminAccountDTO(Integer id, String name, Long accno,
            String accountType, Double balance, Long contact) {

        this.id = id;
        this.name = name;
        this.accno = accno;
        this.accountType = accountType;
        this.balance = balance;
        this.contact = contact;
    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Long getAccno() {
        return accno;
    }

    public void setAccno(Long accno) {
        this.accno = accno;
    }

    public String getAccountType() {
        return accountType;
    }

    public void setAccountType(String accountType) {
        this.accountType = accountType;
    }

    public Double getBalance() {
        return balance;
    }

    public void setBalance(Double balance) {
        this.balance = balance;
    }

    public Long getContact() {
        return contact;
    }

    public void setContact(Long contact) {
        this.contact = contact;
    }
}
