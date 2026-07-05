import API from "./api";

export const getCustomers = (page = 1, search = "") =>
  API.get(`/customers?page=${page}&search=${search}`);

export const createCustomer = (data) => API.post("/customers", data);

export const updateCustomer = (id, data) => API.put(`/customers/${id}`, data);

export const deleteCustomer = (id) => API.delete(`/customers/${id}`);
