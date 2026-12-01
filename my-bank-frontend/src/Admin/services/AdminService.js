
import axios from "axios";

const AdminService = axios.create({
    baseURL: "http://localhost:8080/api/admin"
});

// Admin Login
export const adminLogin = (adminData) => {
    return AdminService.post("/login", adminData);
};

// Get All Customers
export const getAllCustomers = () => {
    return AdminService.get("/customers");
};

// Get All Accounts
export const getAllAccounts = () => {
    return AdminService.get("/accounts");
};

// Search Account
export const getAccountByAccno = (accno) => {
    return AdminService.get(`/accounts/${accno}`);
};

// Get Customer By ID
export const getCustomerById = (id) => {
    return AdminService.get(`/customer/${id}`);
};

// Update Customer
export const updateCustomer = (id, customerData) => {
    return AdminService.put(`/customer/update/${id}`, customerData);
};

export default AdminService;
