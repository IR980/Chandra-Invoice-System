import API from "./api";

export const sendInvoiceEmail = (id,formData) =>{
    return API.post(`/email/send/${id}`,formData,{
        headers: { "Content-Type": "multipart/form-data",}
    });
}