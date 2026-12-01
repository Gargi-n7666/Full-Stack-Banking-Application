
import API from "./api";

const deposit = (customerId, amount) => {
    return API.post(`/deposit/${customerId}`, { amount });
};

const withdraw = (customerId, amount) => {
    return API.post(`/withdraw/${customerId}`, { amount });
};

const getTransactionHistory = (customerId) => {
    return API.get(`/transactions/${customerId}`);
};

const TransactionService = {
    deposit,
    withdraw,
    getTransactionHistory
};

export default TransactionService;
