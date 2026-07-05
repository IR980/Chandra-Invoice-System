import Invoice from "../models/Invoice.js";

const generateInvoiceNumber = async () => {
  const year = new Date().getFullYear();

  const lastInvoice = await Invoice.findOne()
    .sort({ createdAt: -1 });

  let nextNumber = 1;

  if (lastInvoice?.invoiceNumber) {
    const parts =
      lastInvoice.invoiceNumber.split("-");

    nextNumber = Number(parts[2]) + 1;
  }

  return `CE-${year}-${String(nextNumber).padStart(4, "0")}`;
};

export default generateInvoiceNumber;