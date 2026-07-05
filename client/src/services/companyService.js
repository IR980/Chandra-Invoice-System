import API from "./api";

export const getCompany = () => API.get("/company");

export const createCompany = (data) =>
  API.post("/company", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const updateCompany = (id, data) =>
  API.put(`/company/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
