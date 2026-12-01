
import API from "./api";

const getCustomerProfile = (customerId) => {
    return API.get(`/profile/${customerId}`);
};

const CustomerService = {
    getCustomerProfile
};

export default CustomerService;
