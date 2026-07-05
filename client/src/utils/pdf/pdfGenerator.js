import jsPDF from "jspdf";

import drawHeader from "./pdfHeader";
import drawCustomer from "./pdfCustomer";
import drawTransport from "./pdfTransport";
import drawProducts from "./pdfProducts";
import drawSummary from "./pdfSummary";
import drawFooter from "./pdfFooter";

/**
 * Generate Professional Invoice PDF
 *
 * @param {Object} options
 * @param {Object} options.company
 * @param {Object} options.invoice
 * @param {Boolean} options.download
 *
 * @returns {Blob|void}
 */

const generateInvoicePDF = async ({ company, invoice, download = true }) => {
  try {
    // =====================================
    // CREATE PDF
    // =====================================

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
      compress: true,
    });

    pdf.setFont("helvetica");

    // =====================================
    // HEADER
    // =====================================

    const headerEndY = await drawHeader(pdf, company, invoice);

    // =====================================
    // CUSTOMER DETAILS
    // =====================================

    const customerEndY = drawCustomer(
      pdf,
      invoice?.customer || {},
      headerEndY + 3,
    );

    // =====================================
    // TRANSPORT DETAILS
    // =====================================

    const transportEndY = drawTransport(pdf, invoice, customerEndY);

    // =====================================
    // PRODUCT TABLE
    // =====================================

    const productsEndY = drawProducts(pdf, invoice, transportEndY);

    // =====================================
    // SUMMARY
    // =====================================

    const summaryEndY = drawSummary(pdf, invoice, productsEndY + 3);

    // =====================================
    // FOOTER
    // =====================================

    await drawFooter(pdf, company, invoice, summaryEndY + 3);

    // =====================================
    // SAVE / RETURN
    // =====================================

    if (download) {
      pdf.save(`Invoice-${invoice?.invoiceNumber || "Invoice"}.pdf`);
      return;
    }

    return pdf.output("blob");
  } catch (error) {
    console.error("PDF Generation Error:", error);
    throw error;
  }
};

export default generateInvoicePDF;
