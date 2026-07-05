import { FONT, COLORS } from "./pdfConstants";
import { formatDate, loadImageAsBase64 } from "./pdfHelpers";

const drawHeader = async (pdf, company, invoice) => {
  // ==========================================
  // TOP HEADER BAR
  // ==========================================
  pdf.setFillColor(...COLORS.PRIMARY);
  pdf.rect(0, 0, 210, 14, "F");

  pdf.setTextColor(...COLORS.WHITE);
  pdf.setFont(FONT.FAMILY, "bold");
  pdf.setFontSize(18);

  pdf.text("TAX INVOICE", 105, 9, {
    align: "center",
  });

  // ==========================================
  // PAYMENT STATUS
  // ==========================================
  let statusColor = COLORS.DANGER;

  if (invoice?.paymentStatus === "Paid") {
    statusColor = COLORS.PRIMARY;
  } else if (invoice?.paymentStatus === "Partial") {
    statusColor = [255, 140, 0];
  }

  pdf.setFontSize(10);
  pdf.setTextColor(...statusColor);

  pdf.text(`STATUS : ${invoice?.paymentStatus || "Unpaid"}`, 10, 9);

  // ==========================================
  // INVOICE DETAILS
  // ==========================================
  pdf.setTextColor(...COLORS.WHITE);

  pdf.setFontSize(9);

  pdf.text(`Invoice : ${invoice?.invoiceNumber || "-"}`, 198, 6, {
    align: "right",
  });

  pdf.text(`Date : ${formatDate(invoice?.invoiceDate)}`, 198, 11, {
    align: "right",
  });

  // ==========================================
  // COMPANY LOGO
  // ==========================================
  pdf.setDrawColor(36, 63, 111);

  pdf.roundedRect(13, 18, 28, 28, 2, 2);
  if (company?.logo) {
    const logo = await loadImageAsBase64(company.logo);

    if (logo) {
      pdf.addImage(logo, "PNG", 15, 20, 24, 24);
    }
  }

  // ==========================================
  // COMPANY NAME
  // ==========================================
  pdf.setDrawColor(36, 63, 111);
  pdf.setLineWidth(0.8);
  pdf.roundedRect(
    10, // X
    15, // Y
    190, // Width
    35, // Height
    2,
    2,
  );
  pdf.setTextColor(...COLORS.BLACK);

  pdf.setFont(FONT.FAMILY, "bold");
  pdf.setFontSize(20);

  pdf.text(company?.companyName || "", 105, 25, {
    align: "center",
  });

  // ==========================================
  // COMPANY ADDRESS
  // ==========================================
  pdf.setFont(FONT.FAMILY, "normal");
  pdf.setFontSize(10);

  pdf.text(company?.address || "", 105, 32, {
    align: "center",
    maxWidth: 110,
  });

  pdf.text(`GSTIN : ${company?.gstNumber || "-"}`, 105, 39, {
    align: "center",
  });

  pdf.text(`Phone : ${company?.phone || "-"}`, 105, 45, {
    align: "center",
  });

  // if (company?.email) {
  //   pdf.text(`Email : ${company.email}`, 105, 51, {
  //     align: "center",
  //   });
  // }

  // ==========================================
  // HEADER DIVIDER
  // ==========================================
  pdf.setDrawColor(...COLORS.BORDER);
  pdf.setLineWidth(0.5);

  // pdf.line(10, 56, 200, 56);

  // Return the next Y position
  return 52;
};

export default drawHeader;
