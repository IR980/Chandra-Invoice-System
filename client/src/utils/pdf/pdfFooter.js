import autoTable from "jspdf-autotable";
import QRCode from "qrcode";
import { toWords } from "number-to-words";
import { TERMS } from "./pdfConstants";

const drawFooter = async (pdf, company, invoice, startY) => {
  // ===========================
  // START POSITION
  // ===========================

  let y = startY;

  // Add new page if footer doesn't fit
  const pageHeight = pdf.internal.pageSize.getHeight();
  const footerHeight = 25;

  if (y + footerHeight > pageHeight - 10) {
    pdf.addPage();
    y = 10;
  }

  // ===========================
  // AMOUNT IN WORDS
  // ===========================

  const amountWords =
    toWords(Math.round(invoice?.grandTotal || 0)).replace(/\b\w/g, (c) =>
      c.toUpperCase(),
    ) + " Rupees Only";

  // ===========================
  // QR CODE
  // ===========================

  let qrImage = null;

  if (company?.upiId) {
    const qrData =
      `upi://pay?pa=${company.upiId}` +
      `&pn=${company.companyName}` +
      `&am=${invoice?.grandTotal}` +
      `&cu=INR`;

    qrImage = await QRCode.toDataURL(qrData);
  }

  // TERMS + QR + SIGNATURE

  autoTable(pdf, {
    startY: y,

    theme: "grid",

    head: [
      [
        {
          content: "TERMS & CONDITIONS",
          styles: {
            fillColor: [36, 63, 111],
            textColor: [255, 255, 255],
            halign: "center",
            fontStyle: "bold",
            fontSize: 10,
          },
        },
        {
          content: "QR CODE",
          styles: {
            fillColor: [36, 63, 111],
            textColor: [255, 255, 255],
            halign: "center",
            fontStyle: "bold",
            fontSize: 10,
          },
        },
        {
          content: "SIGNATURE",
          styles: {
            fillColor: [36, 63, 111],
            textColor: [255, 255, 255],
            halign: "center",
            fontStyle: "bold",
            fontSize: 10,
            minCellHeight: 5,
          },
        },
      ],
    ],

    body: [
      [
        (invoice?.termsAndConditions?.length
          ? invoice.termsAndConditions
          : TERMS
        )
          .map((item) => `• ${item}`)
          .join("\n"),

        "",

        company?.companyName || "",
      ],
    ],
    headStyles: {
      fillColor: [36, 63, 111],
      textColor: [255, 255, 255],
      halign: "center",
      fontStyle: "bold",
      fontSize: 11,
      minCellHeight: 10, // Increase from default
    },
    styles: {
      fontSize: 10,
      cellPadding: 4,
      lineWidth: 0.3,
      lineColor: [0, 0, 0],
      valign: "middle",
      fontStyle: "bold",
      minCellHeight: 27, // Increase height
    },

    columnStyles: {
      0: {
        cellWidth: 100,
      },

      1: {
        cellWidth: 35,
        halign: "center",
      },

      2: {
        cellWidth: 55,
        halign: "center",
      },
    },

    margin: {
      left: 10,
      right: 10,
    },

    didDrawCell(data) {
      // QR Code
      if (qrImage && data.section === "body" && data.column.index === 1) {
        pdf.addImage(qrImage, "PNG", data.cell.x + 5, data.cell.y + 2, 28, 28);

        pdf.setFontSize(9);

        pdf.text("Scan & Pay", data.cell.x + 19, data.cell.y + 32, {
          align: "center",
        });
      }
    },
  });

  return pdf.lastAutoTable.finalY + 3;
};

export default drawFooter;
