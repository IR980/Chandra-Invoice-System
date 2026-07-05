import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import InvoicePreview from "../components/invoice/InvoicePreview";
import { getCompany } from "../services/companyService";
import { getInvoice } from "../services/invoiceService";
import { sendInvoiceEmail } from "../services/emailService";
import { useNotification } from "../context/NotificationContext";

import { generateInvoicePDF } from "../utils/pdf";

const InvoicePreviewPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [company, setCompany] = useState(null);
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);

  const { loadNotifications } = useNotification();

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      const companyRes = await getCompany();

      setCompany(companyRes.data);

      const invoiceRes = await getInvoice(id);

      setInvoice(invoiceRes.data.invoice);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load invoice");
    } finally {
      setLoading(false);
    }
  };

  // ======================================
  // DOWNLOAD PDF
  // ======================================

  const downloadPDF = async () => {
    try {
      await generateInvoicePDF({
        company,
        invoice,
        download: true,
      });
    } catch (error) {
      console.error(error);

      toast.error("Failed to generate PDF");
    }
  };

  // ======================================
  // EMAIL PDF
  // ======================================

  const handleSendEmail = async () => {
    try {
      const pdfBlob = await generateInvoicePDF({
        company,
        invoice,
        download: false,
      });

      const formData = new FormData();

      formData.append(
        "invoice",
        pdfBlob,
        `Invoice-${invoice.invoiceNumber}.pdf`
      );

      await sendInvoiceEmail(invoice._id, formData);

      await loadNotifications();

      toast.success("Invoice emailed successfully");
    } catch (error) {
      console.error(error);

      toast.error("Failed to send email");
    }
  };

  // ======================================
  // PRINT
  // ======================================

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-semibold">
          Loading Invoice...
        </h2>
      </div>
    );
  }

  if (!invoice) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-red-600">
          Invoice Not Found
        </h2>

        <button
          onClick={() => navigate("/invoices")}
          className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Back To Invoices
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="flex flex-wrap gap-3 mb-6 print:hidden">

        <button
          onClick={() => navigate(-1)}
          className="bg-gray-600 text-white px-5 py-2 rounded-lg hover:bg-gray-700"
        >
          Back
        </button>

        <button
          onClick={handlePrint}
          className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700"
        >
          Print Invoice
        </button>

        <button
          onClick={downloadPDF}
          className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700"
        >
          Download PDF
        </button>

        <button
          onClick={handleSendEmail}
          className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700"
        >
          Email PDF
        </button>

      </div>

      <InvoicePreview
        company={company}
        customer={invoice.customer}
        invoice={invoice}
      />

    </div>
  );
};

export default InvoicePreviewPage;