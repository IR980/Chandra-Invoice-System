import autoTable from "jspdf-autotable";
import { FONT } from "./pdfConstants";
import { formatAmount } from "./pdfHelpers";

const drawSummary = (pdf, invoice, startY) => {
  autoTable(pdf, {
    startY,

    theme: "grid",

    // ===============================
    // TABLE HEADER
    // ===============================
    head: [
      [
        {
          content: "INVOICE SUMMARY",
          colSpan: 2,
          styles: {
            fillColor: [36, 63, 111], // Green
            textColor: [255, 255, 255],
            fontStyle: "bold",
            halign: "center",
            fontSize: 12,
          },
        },
      ],
    ],

    // ===============================
    // TABLE BODY
    // ===============================
    body: [

      ["Transport Charges", formatAmount(invoice?.transportCharges)],

      ["Loading Charges", formatAmount(invoice?.loadingCharges)],

      ["Other Charges", formatAmount(invoice?.otherCharges)],

      ["Discount", formatAmount(invoice?.discount)],

      ["Grand Total", formatAmount(invoice?.grandTotal)],
    ],

    // ===============================
    // GLOBAL STYLE
    // ===============================
    styles: {
      font: FONT.FAMILY,
      fontSize: 10,
      cellPadding: 2,
      lineWidth: 0.3,
      lineColor: [0, 0, 0],
      textColor: [30, 30, 30],
      valign: "middle",
    },

    // ===============================
    // ROW COLORS
    // ===============================
    alternateRowStyles: {
      fillColor: [248, 250, 252],
    },

    // ===============================
    // COLUMN WIDTH
    // ===============================
    columnStyles: {
      0: {
        cellWidth: 120,
        fontStyle: "bold",
      },

      1: {
        cellWidth: 70,
        halign: "right",
      },
    },

    // ===============================
    // CUSTOM COLORS
    // ===============================
    didParseCell(data) {
      

      // Grand Total row
      if (data.section === "body" && data.row.index === 4) {
        data.cell.styles.fillColor = [220, 38, 38];
        data.cell.styles.textColor = [255, 255, 255];
        data.cell.styles.fontStyle = "bold";
      }
    },

    margin: {
      left: 10,
      right: 10,
    },
  });

  return pdf.lastAutoTable.finalY +3;
};

export default drawSummary;
