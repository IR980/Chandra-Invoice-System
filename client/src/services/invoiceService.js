import API from "./api";

export const createInvoice = (data) => API.post("/invoices",data);

export const getInvoices = (params) => API.get("/invoices",{params,});

export const getInvoice = (id) => API.get(`/invoices/${id}`);

export const getInvoiceById = (id) => API.get(`/invoices/${id}`);

export const updateInvoice = (id, data) => API.put(`/invoices/${id}`,data);

export const deleteInvoice = (id) => API.delete(`/invoices/${id}`);

export const getNextInvoiceNumber = () => API.get("/invoices/next-number");