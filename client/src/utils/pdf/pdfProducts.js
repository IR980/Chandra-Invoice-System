import autoTable from "jspdf-autotable";
import { FONT } from "./pdfConstants";

const drawProducts = (pdf, invoice, startY = 160) => {
  autoTable(pdf, {
    startY,

    theme: "grid",

    // Two header rows
    head: [
      [
        {
          content: "PRODUCT DETAILS",
          colSpan: 6,
          styles: {
            halign: "center",
            fillColor: [36, 63, 111], // Purple
            textColor: [255, 255, 255],
            fontStyle: "bold",
            fontSize: 13,
            minCellHeight: 10,
          },
        },
      ],
      ["Sr", "Product", "Caret", "Weight (KG)", "Rate/KG", "Amount"],
    ],

    body:
      invoice.products.map((item) => [
        item.srNo,
        item.productType,
        item.caret,
        Number(item.weight).toFixed(2),
        `Rs. ${Number(item.ratePerKg).toLocaleString("en-IN")}`,
        `Rs. ${Number(item.amount).toLocaleString("en-IN")}`,
      ]) || [],

    styles: {
      font: FONT.FAMILY,
      fontSize: 10,
      cellPadding: 2,
      lineColor: [0, 0, 0],
      lineWidth: 0.3,
      valign: "middle",
      halign: "center",
      textColor: [0, 0, 0],
      overflow: "linebreak",
    },

    // Style for the second header row
    headStyles: {
      fillColor: [36, 63, 111], // Dark Purple
      textColor: [255, 255, 255],
      fontStyle: "bold",
      halign: "center",
      valign: "middle",
      minCellHeight: 8,
    },

    bodyStyles: {
      textColor: [0, 0, 0],
    },

    alternateRowStyles: {
      fillColor: [248, 245, 255],
    },

    columnStyles: {
      0: {
        cellWidth: 15,
        fontStyle: "bold",
      },
      1: {
        cellWidth: 60,
        halign: "left",
      },
      2: {
        cellWidth: 22,
      },
      3: {
        cellWidth: 28,
      },
      4: {
        cellWidth: 30,
        halign: "right",
      },
      5: {
        cellWidth: 35,
        halign: "right",
      },
    },

    margin: {
      left: 10,
      right: 10,
    },

    // Keep merged title row purple
    didParseCell(data) {
      if (data.section === "head" && data.row.index === 0) {
        data.cell.styles.fillColor = [36, 63, 111];
        data.cell.styles.textColor = [255, 255, 255];
        data.cell.styles.fontStyle = "bold";
        data.cell.styles.fontSize = 13;
        data.cell.styles.halign = "center";
      }

      if (data.section === "head" && data.row.index === 1) {
        data.cell.styles.fillColor = [36, 63, 111];
        data.cell.styles.textColor = [255, 255, 255];
        data.cell.styles.fontStyle = "bold";
      }
    },
  });

  return pdf.lastAutoTable.finalY + 3;
};

export default drawProducts;
