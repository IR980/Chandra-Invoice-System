import API from "./api";

export const recordPayment = (id, data) => API.put(`/payments/${id}`, data);

export const getPayments = () => API.get("/payments");

export const updatePayment = (id, data) => API.put(`/payments/${id}`,data);

export const deletePayment = (id) => API.delete(`/payments/${id}`);